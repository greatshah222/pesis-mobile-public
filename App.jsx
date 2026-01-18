import './global.css';
import './src/constants/DCSLocalize.js'; // react i18n

import { Provider } from 'react-redux';
import React, { useEffect, useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { createTheme, ThemeProvider } from '@rneui/themed';
import { PersistGate } from 'redux-persist/integration/react';
import Toast, { ErrorToast } from 'react-native-toast-message';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import AppNavContainer from '@src/navigations/index.js';
import persistStore from 'redux-persist/es/persistStore';

import { store } from '@src/store/redux/store';
import { queryClient } from '@src/utils/queryClient';
import { SplashScreen } from '@src/screens/splash-screen.js';

let persistors = persistStore(store);

function App() {
  const [loading, setLoading] = useState(true);

  const theme = createTheme({
    lightColors: {
      primary: '#25235d', // THIS IS BRAND IN WEBSITE, BUTTON AND OTHER COLOR taken from their website
      background: '#181641', // THIS IS BRAND ALT IN WEBSITE

      grey: '#bdc6cf', // THIS SHOULD BE SUBTLE COLOR TO FOREGROUND , SO IF FOREGROUND IS WHITE IT SHOULD BE WHITTISH -GREY
      error: '#ff190c',

      foreground: '#ffffff', // OPPOSITE OF WHITE
      white: '#ffffff', // // ORIGINAL WHITE NO CHANGE
      black: '#000000', // ORIGINAL BLACK NO CHANGE

      brandHover: '#dcf000',
    },
    darkColors: {
      primary: '#181641',

      background: '#080808',

      grey: '#bdc6cf',
      error: '#bf2c24',

      foreground: '#ffffff', // OPPOSITE OF BLACK
      white: '#ffffff', // // ORIGINAL WHITE NO CHANGE
      black: '#000000', // ORIGINAL BLACK NO CHANGE

      brandHover: '#dcf000',
    },
    mode: 'light',
    spacing: {
      xs: 2,
      sm: 4,
      md: 8,
      lg: 16,
      xl: 32,
    },
  });

  const toastConfig = {
    error: props => (
      <ErrorToast
        {...props}
        contentContainerStyle={{
          flex: 1,
        }}
        text1NumberOfLines={3}
        text2NumberOfLines={4}
        text1Style={{
          fontSize: 15,
        }}
        text2Style={{
          fontSize: 14,
        }}
        style={{
          borderRadius: 4,
        }}
      />
    ),
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);
  return (
    <GestureHandlerRootView>
      <ThemeProvider theme={theme}>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistors}>
            <QueryClientProvider client={queryClient}>
              <SafeAreaProvider>
                {loading ? <SplashScreen /> : <AppNavContainer />}
                <Toast config={toastConfig} />
              </SafeAreaProvider>
            </QueryClientProvider>
          </PersistGate>
        </Provider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

export default App;
