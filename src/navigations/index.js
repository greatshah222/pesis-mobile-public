import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { useTheme, useThemeMode } from '@rneui/themed';

import DeviceInfo from 'react-native-device-info';
import { useDispatch, useSelector } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { NavigationBar } from '@zoontek/react-native-navigation-bar';

import {
  selectIsLoggedIn,
} from '@src/store/redux/features/auth/authSlice';
import { navigationRef } from '@src/navigations/RootNavigator';
import AuthNavigator from '@src/navigations/AuthNavigator';
import MainNavigator from '@src/navigations/MainNavigator';
import { ORGANIZATION_CONFIG } from '@src/organization-config';
import {
  getCurrentDeviceTheme,
  getDeviceId,
  registerDevice,
  setDeviceType,
} from '@src/store/redux/features/device/deviceSlice';
import { syncOrientationForRoute } from '@src/utils/screen-orientation';

export default function AppNavContainer() {
  const deviceId = useSelector(getDeviceId);
  const { theme } = useTheme();
  const { setMode, mode } = useThemeMode();

  const { loading, user } = useSelector(state => state.auth);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const currentTheme = useSelector(getCurrentDeviceTheme);

  const dispatch = useDispatch();

  const [isAuthenticated, setIsAuthenticated] = React.useState(isLoggedIn);
  const activeRouteNameRef = React.useRef();

  const styles = createStyles({ theme });

  useEffect(() => {
    if (!loading && user?.user_token && isLoggedIn) {
      setTimeout(() => {
        setIsAuthenticated(true);
      }, 10);
    } else {
      setIsAuthenticated(false);
    }
  }, [loading, user, isLoggedIn, dispatch]);

  useEffect(() => {
    if (!deviceId) {
      // WE HAVE TO CREATE DEVICE ID IF IT DOES NOT EXISTS IN THE DEVICE STORAGE

      const createDeviceId = async () => {
        const userAgent = await DeviceInfo.getUserAgent();
        const deviceTypeLocal = DeviceInfo.getDeviceType();
        dispatch(registerDevice(userAgent));
        dispatch(setDeviceType(deviceTypeLocal));
      };
      createDeviceId();
    }
  }, [deviceId, dispatch]);

  useEffect(() => {
    const comsrifuh = async () => {
      // dispatch(clearDeviceId());
      // dispatch(logout());
    };
    comsrifuh();
  }, []);

  useEffect(() => {
    if (currentTheme && mode !== currentTheme) {
      setTimeout(() => {
        setMode(currentTheme || ORGANIZATION_CONFIG.DEVICE_DEFAULT_THEME);
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTheme, mode]);

  const handleNavigationReady = React.useCallback(() => {
    const routeName = navigationRef.current?.getCurrentRoute()?.name;

    if (!routeName) {
      return;
    }

    activeRouteNameRef.current = routeName;
    syncOrientationForRoute(routeName);
  }, []);

  const handleNavigationStateChange = React.useCallback(() => {
    const routeName = navigationRef.current?.getCurrentRoute()?.name;

    if (!routeName || routeName === activeRouteNameRef.current) {
      return;
    }

    activeRouteNameRef.current = routeName;
    syncOrientationForRoute(routeName);
  }, []);

  return (
    <View style={styles.container}>
      {/* // we are passing navigation ref causing navigation is not availbel everwhere especially in data files */}
      <StatusBar
        barStyle={mode === 'dark' ? 'light-content' : 'light-content'}
      />
      <NavigationBar
        hidden={false}
        barStyle={mode === 'dark' ? 'light-content' : 'dark-content'}
      />
      <NavigationContainer
        ref={navigationRef}
        onReady={handleNavigationReady}
        onStateChange={handleNavigationStateChange}
      >
        {isAuthenticated ? <MainNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </View>
  );
}

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
    },
  });
