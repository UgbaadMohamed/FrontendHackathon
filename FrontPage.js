import React, { useRef, useEffect } from 'react';
import {
  Animated,
  SafeAreaView,
  StyleSheet,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

export default function FrontPage() {
  const logoAnimation = useRef(new Animated.Value(-100)).current;

  const navigation = useNavigation();

  useEffect(() => {
    Animated.timing(logoAnimation, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={['#0A0C38', '#003D96', '#1E293B']}
      style={styles.gradientBackground}
    >
      <SafeAreaView style={styles.container}>
        <Animated.View
          style={{
            transform: [{ translateY: logoAnimation }],
          }}
        >
          <Image
            source={require('./logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 320,
    height: 320,
  },
});