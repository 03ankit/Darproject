import React from "react";
import { useSelector } from "react-redux";
import { AuthNavigator } from "./Navigator";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTab from "./BottomNavigator";
import MapScreen from "../screens/home/MapScreen";

const Stack = createNativeStackNavigator();

const MainNavigator = () => {
  // ✅ If user has already verified OTP (persisted), skip auth flow
  const isLoggedIn = useSelector((state) => state.isLoggedIn);
  console.log("isLoggedIn", isLoggedIn);

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      // Start directly at BottomTab if already logged in
      initialRouteName={isLoggedIn ? 'BottomTab' : 'Auth'}
    >
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="BottomTab" component={BottomTab} />
      <Stack.Screen name="MapScreen" component={MapScreen} />
    </Stack.Navigator>
  );
};

export default MainNavigator;