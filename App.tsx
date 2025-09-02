import React, { useState, useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Provider } from 'react-redux';
import store from './src/redux/store';
import AppNavigator from './src/naviagtions/AppNavigator';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import messaging from '@react-native-firebase/messaging';
import { configureGoogleSignIn } from './src/utils/googleSiginSetup';

export default function App() {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // Configure Google Sign-In on first render
  useEffect(() => {
    configureGoogleSignIn();

    const unsubscribe = auth().onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);

     
      if (currentUser) {
        const fcmToken = await messaging().getToken(); // Get FCM Token
        console.log(' FCM Token:', fcmToken); // Log FCM Token
        
        await firestore() 
          .collection('users')
          .doc(currentUser.uid)
          .collection('tokens')
          .doc('fcm')
          .set({ token: fcmToken }); // Save FCM Token
      }

      if (initializing) setInitializing(false); // Set initializing to false
    });

    return unsubscribe;
  }, [initializing]);

  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <AppNavigator isAuthenticated={!!user} />
    </Provider>
  );
}
