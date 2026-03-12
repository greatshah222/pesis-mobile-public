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
import { defaultTheme } from '@src/organization-config.js';
import { SplashScreen } from '@src/screens/splash-screen.js';
import { lockToPortraitOrientation } from '@src/utils/screen-orientation';

let persistors = persistStore(store);

function App() {
  const [loading, setLoading] = useState(true);

  const theme = createTheme(defaultTheme);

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

  useEffect(() => {
    lockToPortraitOrientation();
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
