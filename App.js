import React from 'react';
import { StatusBar, ActivityIndicator, View } from 'react-native';
import SplashScreen from 'react-native-splash-screen';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import Navigator from './src/navigation/MainNavigatior';
import {
  navigationRef,
  getPendingNavigation,
  clearPendingNavigation,
  navigate,
} from './src/navigation/NavigationService';
import { store, persistor } from './src/redux/store';
import { colors } from './src/constants/colors';

const onNavigatorReady = () => {
  SplashScreen.hide();

  const pending = getPendingNavigation();
  if (pending) {
    setTimeout(() => {
      navigate(pending.name, pending.params);
      clearPendingNavigation();
    }, 500);
  }
};

// Shown while redux-persist is rehydrating from AsyncStorage
const LoadingScreen = () => (
  <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
    <ActivityIndicator color={colors.primary} size="large" />
  </View>
);

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingScreen />} persistor={persistor}>
        <SafeAreaProvider>
          <StatusBar
            translucent={true}
            backgroundColor={'transparent'}
            barStyle={'dark-content'}
            animated={true}
          />
          <NavigationContainer ref={navigationRef} onReady={onNavigatorReady}>
            <Navigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;