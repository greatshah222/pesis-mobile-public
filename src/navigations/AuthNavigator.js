import React from 'react';
import { useTheme } from '@rneui/themed';
import { useTranslation } from 'react-i18next';
import { createStackNavigator } from '@react-navigation/stack';

import { LOGIN, SIGN_UP } from '@src/constants/routeNames';
import { LoginScreen } from '@src/screens/login-screen.js';
import { SignupScreen } from '@src/screens/signup-screen';

const AuthNavigator = () => {
  const AuthStack = createStackNavigator();
  const { t } = useTranslation();
  const { theme } = useTheme();

  return (
    <AuthStack.Navigator
      screenOptions={{
        headerShown: false,

        // the screen background color is cardStyle

        cardStyle: { backgroundColor: theme.colors.background },
      }}
      initialRouteName={LOGIN}
    >
      <AuthStack.Screen name={LOGIN} component={LoginScreen} />
      <AuthStack.Screen
        name={SIGN_UP}
        component={SignupScreen}
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTitle: t('login.login'),
          headerTintColor: theme.colors.foreground,
          headerShadowVisible: false,
          headerBackTitleVisible: true,
        }}
      />
    </AuthStack.Navigator>
  );
};

export default AuthNavigator;
