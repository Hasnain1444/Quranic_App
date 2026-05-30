import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TouchableWithoutFeedback } from 'react-native';
import { useNavigation } from 'expo-router';
import {useRouter } from 'expo-router';

const SignupScreen: React.FC = () => {
  const navigation = useNavigation();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.heading}>Sign Up</Text>
        <TouchableOpacity style={styles.googleButton} onPress={()=>router.push('/(Allscreens)/Quran')}>
          <Image source={require('@/assets/images/google-icon.png')} style={styles.googleIcon} />
          <Text style={styles.googleText}>Log in with Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.emailButton}>
          <Image source={require('@/assets/images/mail-icon.png')} style={styles.mailIcon} />
          <Text style={styles.emailText}>Log in with email</Text>
        </TouchableOpacity>
      </View>
        <TouchableWithoutFeedback onPress={() => {}}>
        <Text style={styles.signUpText}>
          Do you already have an account ? <Text style={styles.signUpLink} onPress={() => router.push('/(signpages)/sign-in')}>Log In</Text>
        </Text>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between', // Pushes content to top and sign-up to bottom
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    paddingTop : 150,
    alignItems: 'center',
  },
  heading: {
    
    fontWeight: '500',
    fontSize: 35,
    lineHeight: 42,
    color: '#000000',
    textAlign: 'center',
    marginBottom: 40,
  },
  googleButton: {
    width: '100%',
    height: 54,
    borderWidth: 3,
    borderColor: '#E0E0E0',
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft : 20,
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
    maxWidth: 362,
  },
  googleIcon: {
    width: 22,
    height: 22,
    marginRight: 10,
  },
  googleText: {
    fontFamily: 'Inter',
    fontWeight: '800',
    fontSize: 16,
    lineHeight: 19,
    color: '#020000',
    marginLeft : 15
  },
  emailButton: {
    width: '100%',
    height: 54,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 20,
    backgroundColor: '#F68A49',
    marginBottom: 20,
    maxWidth: 362,
  },
  mailIcon: {
    width: 24,
    height: 30,
    marginRight: 10,
    color : '#ffff'
  },
  emailText: {
    fontFamily: 'Inter',
    fontWeight: '800',
    fontSize: 16,
    lineHeight: 19,
    color: '#FFFFFF',
    marginLeft : 15
  },
  signUpText: {
    fontFamily: 'Inter',
    fontWeight: '500',
    fontSize: 18,
    lineHeight: 24,
    color: '#85817E',
    textAlign: 'center',
    marginBottom: 20, // Space from the bottom
  },
  signUpLink: {
    color: '#007bff',
    fontWeight: '700',
  },
});

export default SignupScreen;