import { useNavigation } from '@react-navigation/native';
import React from "react";
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useRouter } from 'expo-router';

const Screen: React.FC = () => {
  const navigation = useNavigation();
const router = useRouter();
  return (
  <SafeAreaView style={styles.container}>
   
      <Image
        source={require('@/assets/images/image2.jpg')}
        resizeMode="cover"
        
        style={styles.background}
      />
      <View style={styles.textContainer}>
        <Text style={styles.title}>
          Learn from Quranic stories
        </Text>
        <Text style={styles.description}>
          With every new word you learn, you can
           test your knowledge by appling it on the Quran.
        </Text>
      </View>
      <View style={styles.dots}>
        <Text style={styles.dot}>•</Text>
        <Text style=
        {
          [
            styles.dot,
            styles.colordot
          ]
        }
        
        >•</Text>
        
        <Text style={styles.dot}>•</Text>
      </View>
      <TouchableOpacity style={styles.getStartedButton} onPress={() => router.push("/screen")}>
        <Text style={styles.getStartedText}>Get Started</Text>
      </TouchableOpacity>
    <Text style={styles.loginText}>
  Do you already have an account?{' '}
   <Text
      style={styles.loginLink}
      onPress={() => router.push('/(signpages)/sign-in')}
    >
      Log In
    </Text>
</Text>
  
  </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
   backgroundColor : "white",
    alignItems: 'center',
    top : 50
   
  },
  background: {
    position: 'relative',
    width: '100%',
    height: '40%',
    top: 0,
    
  },
  textContainer: {
   
    paddingHorizontal: 20,
    
  },
  title: {
    fontSize: 30,
    color: '#333333',
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 10,
  },
  description: {
    fontSize: 18,
    marginTop : 10,
    color: '#666666',
   
    lineHeight: 20,
  },
  dots: {

    marginTop : 30,
    flexDirection: 'row',
    justifyContent: 'center',
   
  },
  dot: {
    fontSize: 50,
    color: '#666666',
    marginHorizontal: 5,
  },
  getStartedButton: {
    backgroundColor: '#f4a261',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    width : "90%",
    height : 60
  },
  getStartedText: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: 'bold',
  },
  loginText: {
    color: "gray",
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 15,
    marginHorizontal : 20,

    
  },
  colordot :{
    color : '#f4a261'
  } ,
  loginLink :{
     color: '#007bff'
  }
  });
    

export default Screen