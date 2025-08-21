import { createStackNavigator } from '@react-navigation/stack';
import * as Notifications from 'expo-notifications';
import React, { useEffect } from 'react';
import AnimatedEx from './src/Animations/Animated/Basic';
// import InfiniteScroll from './src/InfiniteScroll/'
import { AppProvider } from './src/context/AppContext';

const Stack = createStackNavigator();

export default function App() {

  useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Please enable notifications in settings.');
      }
    })();
  }, []);

  useEffect(() => {
   Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),

    });

    return () => {
     
    };
  }, []);

  return (
    <AppProvider>
     {/* <BallBounce/> */}
     <AnimatedEx/>
     {/* <InfiniteScroll/> */}
    </AppProvider>
  );
}
