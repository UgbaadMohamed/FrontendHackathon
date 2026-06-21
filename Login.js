import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { auth, db } from './config/firebase'; 
import { Image } from 'react-native';


export default function Login({ navigation, onLoginSuccess }) {
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Create new account
  async function createAccount() {
    if (!email || !password || !firstName || !lastName) {
      setErrorMessage('All fields are required.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    try {
      setLoading(true);
    
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
    
      const user = userCredential.user;
    
      console.log("User created:", user.uid);
    
      console.log("Saving to Firestore...");
    
      await setDoc(doc(db, 'users', user.uid), {
        firstName,
        lastName,
        email,
        createdAt: new Date(),
      });
    
      console.log("Firestore save SUCCESS");
    
      onLoginSuccess();
      navigation.navigate('Discovery');
    
    } catch (error) {
      console.error("FULL ERROR:", error);
      console.error("ERROR CODE:", error.code);
      console.error("ERROR MESSAGE:", error.message);
    
      setErrorMessage(error.message);
    }
  }

  // Handle login
  async function handleLogin() {
    if (loading) return;

    if (!email || !password) {
      setErrorMessage('Both email and password are required.');
      return;
    }

    try {
      setLoading(true);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log('Logged in as:', userCredential.user);

      onLoginSuccess();
      navigation.navigate('Discovery');
    } catch (error) {
      console.error('Error logging in:', error.message);
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
<View style={styles.topSection}>
  <Image
    source={require('./logo.png')}
    style={styles.logo}
    resizeMode="contain"
  />
</View>
  
      <View style={styles.card}>
    <Text style={styles.title}>
  {isCreatingAccount ? 'Create Account' : 'Sign In'}
</Text>
  
        {errorMessage && (
          <Text style={styles.error}>{errorMessage}</Text>
        )}
  
        {isCreatingAccount && (
          <>
            <TextInput
              style={styles.input}
              placeholder="First Name"
              placeholderTextColor="#94A3B8"
              value={firstName}
              onChangeText={setFirstName}
            />
  
            <TextInput
              style={styles.input}
              placeholder="Last Name"
              placeholderTextColor="#94A3B8"
              value={lastName}
              onChangeText={setLastName}
            />
          </>
        )}
  
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#94A3B8"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
  
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#94A3B8"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
  
        <View style={styles.buttonContainer}>
          <Button
            title={
              loading
                ? 'Processing...'
                : isCreatingAccount
                ? 'Create Account'
                : 'Login'
            }
            onPress={isCreatingAccount ? createAccount : handleLogin}
            disabled={loading}
            color="#41527C"
          />
        </View>
  
        <View style={styles.buttonContainer}>
          <Button
            title={
              isCreatingAccount
                ? 'Already have an account? Login'
                : 'Create New Account'
            }
            onPress={() => {
              setIsCreatingAccount(!isCreatingAccount);
              setErrorMessage('');
            }}
            color="#64748B"
          />
        </View>
  
        {loading && (
          <ActivityIndicator
            size="large"
            color="#41527C"
            style={{ marginTop: 15 }}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  topSection: {
    height: 360,
    backgroundColor: '#41527C',

    justifyContent: 'center',
    alignItems: 'center',

    borderBottomRightRadius: 260,
  },



  card: {
    flex: 1,

    backgroundColor: '#FFFFFF',

    marginTop: -90,

    borderTopLeftRadius: 120,

    paddingHorizontal: 35,
    paddingTop: 60,
  },

  title: {
    fontSize: 42,
    fontWeight: '700',
    color: '#2B2B2B',

    marginBottom: 50,
  },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#D5DCE8',

    paddingVertical: 16,

    marginBottom: 28,

    fontSize: 16,
    color: '#333333',

    backgroundColor: 'transparent',
  },

  error: {
    color: '#E53935',
    marginBottom: 15,
  },

  buttonContainer: {
    marginTop: 20,
    marginBottom: 15,

    borderRadius: 14,
    overflow: 'hidden',
  },
});