import React from 'react';
import { useSelector } from 'react-redux';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import IntroScreen  from '../screens/auth/IntroScreen';
import LoginScreen  from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import OTPScreen    from '../screens/auth/OtpScreen';
//import HomeScreen   from '../screens/home/homeScreen';
import SavedScreen  from '../screens/home/SavedScreen';
import TripsScreen  from '../screens/home/TripsScreen';
import InboxScreen  from '../screens/home/InboxScreen';
import MoreScreen   from '../screens/home/MoreScreen';
import HomeScreen from '../screens/home/HomeScreens'; 

const AuthStack = createNativeStackNavigator();
const HomeStack = createNativeStackNavigator();
const SavedStack = createNativeStackNavigator();
const TripsStack = createNativeStackNavigator();
const InboxStack = createNativeStackNavigator();
const MoreStack = createNativeStackNavigator();

// const Navigator = () => {
//   // Read persisted introSeen flag from Redux store
//   const introSeen = useSelector((state) => state.introSeen);

//   // Show auth screens until user is logged in; afterwards show the main app
//   const isLoggedIn = useSelector((state) => state.auth?.isLoggedIn);

//   if (!isLoggedIn) {
//     return (
//       <AuthStack.Navigator
//         screenOptions={{ headerShown: false }}
//         initialRouteName={introSeen ? 'Login' : 'Intro'}
//       >
//         <AuthStack.Screen name="Intro"   component={IntroScreen}  />
//         <AuthStack.Screen name="Login"   component={LoginScreen}  />
//         <AuthStack.Screen name="OTP"     component={OTPScreen}    />
//         <AuthStack.Screen name="Signup"  component={SignupScreen} />
//       </AuthStack.Navigator>
//     );
//   }


     
// };


const AuthNavigator = () => {
  // Read the persisted flag — redux-persist rehydrates before this renders
  // because App.js wraps everything in <PersistGate>
  const introSeen = useSelector((state) => state.introSeen);

  return (
    <AuthStack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={introSeen ? 'Login' : 'Intro'}
    >
      <AuthStack.Screen name="Intro"   component={IntroScreen}  />
      <AuthStack.Screen name="Login"   component={LoginScreen}  />
      <AuthStack.Screen name="OTP"     component={OTPScreen}    />
      <AuthStack.Screen name="Signup"  component={SignupScreen} />
    </AuthStack.Navigator>
  );
};


const HomeNavigator = () => {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeScreen" component={HomeScreen} />
    </HomeStack.Navigator>
  );
};

const SavedNavigator = () => {
  return (
    <SavedStack.Navigator screenOptions={{ headerShown: false }}>
      <SavedStack.Screen name="SavedScreen" component={SavedScreen} />
    </SavedStack.Navigator>
  );
};

const TripsNavigator = () => {
  return (
    <TripsStack.Navigator screenOptions={{ headerShown: false }}>
      <TripsStack.Screen name="TripsScreen" component={TripsScreen} />
    </TripsStack.Navigator>
  );
};

const InboxNavigator = () => {
  return (
    <InboxStack.Navigator screenOptions={{ headerShown: false }}>
      <InboxStack.Screen name="InboxScreen" component={InboxScreen} />
    </InboxStack.Navigator>
  );
};

const MoreNavigator = () => {
  return (
    <MoreStack.Navigator screenOptions={{ headerShown: false }}>
      <MoreStack.Screen name="MoreScreen" component={MoreScreen} />
    </MoreStack.Navigator>
  );
};

export {
  HomeNavigator,
  SavedNavigator,
  TripsNavigator,
  InboxNavigator,
  MoreNavigator,
  IntroScreen,
  AuthNavigator,
};