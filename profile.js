import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { doc, getDoc, setDoc, getFirestore } from 'firebase/firestore';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { app } from './config/firebase';
import styles from './styles'; 

const database = getFirestore(app);
const auth = getAuth(app); //adg - brugerne

export default function ProfilInfo() {

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profilePicture, setProfilePicture] = useState('https://fs.kibu.ac.ke/wp-content/uploads/2021/10/NoProfile.png'); // Default placeholder 
  const [isEditing, setIsEditing] = useState(false); 
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [imageLink, setImageLink] = useState('');

  useEffect(() => {
    const fetchUserData = async (uid) => {
      try {
        const docRef = doc(database, 'users', uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUserData(docSnap.data());
          setName(docSnap.data().firstName + ' ' + docSnap.data().lastName);
          setEmail(docSnap.data().email);
          setImageLink(docSnap.data().imageLink || ''); 
        } else {
          setError('No data found for this user.');
        }
      } catch (err) {
        setError('Error fetching user data.');
      } finally {
        setLoading(false);
      }
    };

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        fetchUserData(user.uid);
      } else {
        setError('No user is logged in.');
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#A91B0D" />
        <Text>Loading user data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }


  
  const handleEdit = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = async () => {
    try {
      const user = auth.currentUser;
      if (user) {
        const docRef = doc(database, 'users', user.uid);
        
        // Update Firestore 
        await setDoc(docRef, {
          firstName: name.split(' ')[0], 
          lastName: name.split(' ')[1], 
          email: email,
          imageLink: imageLink || profilePicture, 
        }, { merge: true }); // Merge to avoid overwriting other fields

        setIsEditing(false);
        console.log('User data saved successfully.');
      }
    } catch (err) {
      setError('Error saving user data.');
    }
  };

  return (
    <View style={styles.container}>


      {/* Profile Picture */}
      <View style={styles.profileImageContainer}>
        <Image source={{ uri: imageLink || profilePicture }} style={styles.profileImage} />
        <TextInput
          style={styles.input}
          value={imageLink}
          onChangeText={setImageLink}
          placeholder="Enter image URL"
        />
        <TouchableOpacity style={styles.uploadButton} onPress={() => alert('Function to upload picture')}>
          <Text style={styles.uploadButtonText}>Upload Picture</Text>
        </TouchableOpacity>
      </View>

      {/* Profile Data */}
      <View style={styles.profileInfoContainer}>
        <Text style={styles.label}>Full Name:</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
        ) : (
          <Text style={styles.text}>{name}</Text>
        )}

        <Text style={styles.label}>Email:</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
        ) : (
          <Text style={styles.text}>{email}</Text>
        )}

        {/* Edit / Save Button */}
        <TouchableOpacity style={styles.editButton} onPress={isEditing ? handleSave : handleEdit}>
          <Text style={styles.editButtonText}>{isEditing ? 'Save' : 'Edit'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
