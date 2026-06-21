import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, Text, TouchableOpacity, Animated, Dimensions, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { getAuth, signOut } from 'firebase/auth';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import * as FileSystem from 'expo-file-system'; // For file handling
import * as Sharing from 'expo-sharing'; // For sharing the CSV
import GeoSearch from './GeoSearch'; // GeoSearch Screen
import Login from './Login'; // Login Screen
import Profile from './profile'; // Profile Screen
import Feedback from './Feedback'; // Feedback Screen
import { app } from './config/firebase';
import FrontPage from './FrontPage'; // Import FrontPage component
import { registerRootComponent } from 'expo'; // Import registerRootComponent from expo

const db = getFirestore(app);
const auth = getAuth();
const Stack = createStackNavigator();

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Track login status
  const [locations, setLocations] = useState([]); // Fetched locations
  const [loading, setLoading] = useState(false); // Track loading status
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Side menu toggle
  const [menuAnim] = useState(new Animated.Value(-Dimensions.get('window').width)); // Animation for menu


  // Function to fetch groundwater data from Firebase
  const fetchGroundwaterData = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, 'groundwaterData'));
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push(doc.data());
      });
      setLocations(data); // Set the fetched locations
    } catch (error) {
      console.error('Error fetching groundwater data:', error);
    } finally {
      setLoading(false);
    }
  };


  // Fetch data once user is logged in
  useEffect(() => {
    if (isLoggedIn) {
      fetchGroundwaterData(); // Fetch data when logged in
    }
  }, [isLoggedIn]);


  // Toggle the side menu visibility
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    Animated.timing(menuAnim, {
      toValue: isMenuOpen ? -Dimensions.get('window').width : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };


  // Handle logout logic
  const handleLogout = async (navigation) => {
    try {
      await signOut(auth); // Sign the user out
      setIsLoggedIn(false); // Reset login status
      navigation.navigate('Login'); // Navigate to Login screen
    } catch (error) {
      console.error('Error logging out:', error.message);
    }
  };


  // Function to generate and share CSV file
  const generateCSV = (locations) => {
    const headers = ['Latitude', 'Longitude', 'Availability', 'Recommendation', 'Turbidity', 'pH', 'Safety Status'];
    const csvRows = [headers];
    locations.forEach((entry) => {
      const row = [
        entry.latitude,
        entry.longitude,
        entry.availability || 'N/A',
        entry.recommendation || 'N/A',
        entry.turbidity || 'N/A',
        entry.pH || 'N/A',
        entry.safetyStatus || 'Unknown',
      ];
      csvRows.push(row);
    });


    const csvString = csvRows.map(row => row.join(',')).join('\n');


    if (Platform.OS === 'web') {
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'groundwaterData.csv';
      link.click();
    } else {
      const fileUri = FileSystem.documentDirectory + 'groundwaterData.csv';
      FileSystem.writeAsStringAsync(fileUri, csvString)
        .then(() => {
          Sharing.shareAsync(fileUri);
        })
        .catch(err => {
          console.error('Error writing CSV file:', err);
        });
    }
    
  };


  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={isLoggedIn ? 'Discovery' : 'FrontPage'}>
        {/* FrontPage Screen for non-logged-in users */}
        <Stack.Screen
          name="FrontPage"
          options={{ title: '', headerShown: false }}
        >
          {({ navigation }) => (
            <FrontPage navigation={navigation} />
          )}
        </Stack.Screen>

        {/* Login Screen */}
        <Stack.Screen name="Login">
          {props => (
            <Login {...props} onLoginSuccess={() => setIsLoggedIn(true)} />
          )}
        </Stack.Screen>

        {/* Discovery Screen (after successful login) */}
        <Stack.Screen
          name="Discovery"
          options={{ title: '', headerShown: false }} // Disable default header
        >
          {({ navigation }) => (
            <View style={{ flex: 1 }}>
              {/* Custom Navigation Bar */}
              <View style={styles.navContainer}>
                <TouchableOpacity onPress={toggleMenu} style={styles.icon}>
                  <Ionicons name="menu" size={28} color="#f2f2f2" />
                </TouchableOpacity>
                <View style={styles.navCenterItem}></View>
              </View>

              {/* Side Menu */}
              {isMenuOpen && (
                <Animated.View
                  style={[
                    styles.sideMenu,
                    {
                      transform: [{ translateX: menuAnim }],
                      backgroundColor: '#444',
                    },
                  ]}
                >
                  <TouchableOpacity onPress={toggleMenu} style={styles.closeButton}>
                    <Ionicons name="close" size={24} color="#fff" />
                  </TouchableOpacity>
                  <Text style={styles.menuHeader}>Water World</Text>

                  <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                    <Text style={styles.menuItem}>Profile</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => navigation.navigate('Feedback')}>
                    <Text style={styles.menuItem}>Feedback</Text>
                  </TouchableOpacity>

                  {/* Export as CSV Button */}
                  <TouchableOpacity onPress={() => generateCSV(locations)} style={styles.menuItem}>
                    <Text style={styles.menuItemText}>Export as CSV</Text>
                  </TouchableOpacity>

                  {/* Logout Button */}
                  <TouchableOpacity onPress={() => handleLogout(navigation)}>
                    <Text style={styles.menuItem}>Logout</Text>
                  </TouchableOpacity>
                </Animated.View>
              )}

              {/* GeoSearch Component */}
              <GeoSearch locations={locations} loading={loading} />
            </View>
          )}
        </Stack.Screen>

        {/* Profile and Feedback screens */}
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Feedback" component={Feedback} />
      </Stack.Navigator>

      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text>Loading data...</Text>
        </View>
      )}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  navContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 25,
    elevation: 5,
  },
  navCenterItem: {
    flex: 1,
    alignItems: 'center',
  },
  icon: {
    marginLeft: 0,
  },
  sideMenu: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '75%',
    height: '100%',
    padding: 20,
    backgroundColor: '#A8D5BA',
    zIndex: 1000,
    elevation: 10,
    borderRightWidth: 2,
    borderRightColor: '#1E3A8A',
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 10,
    backgroundColor: '#ffffff',
    borderRadius: 50,
  },
  menuHeader: {
    fontSize: 22,
    color: '#ffffff',
    fontWeight: '600',
    marginBottom: 30,
  },
  menuItem: {
    fontSize: 18,
    color: '#ffffff',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  menuItemText: {
    fontSize: 18,
    color: '#ffffff',
  },
  loading: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -50 }],
    alignItems: 'center',
  },
});

// Register the root component
registerRootComponent(App);

export default App;
