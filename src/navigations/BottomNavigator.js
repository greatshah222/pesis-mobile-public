import React from 'react';
import { useTranslation } from 'react-i18next';
import { Icon, useTheme } from '@rneui/themed';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { HOME, RECORDINGS, SETTINGS } from '@src/constants/routeNames';

import { HomeScreen } from '@src/screens/home-screen';
import { ClubsScreen } from '@src/screens/clubs-screen';
import { SettingsNavigator } from '@src/navigations/SettingsNavigator';
import { globalTextStyles } from '@src/utils/global-text-styles';

export const BottomNavigator = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const styles = createStyles({ theme });
  const BottomTab = createBottomTabNavigator();

  return (
    <BottomTab.Navigator
      screenOptions={() => ({
        tabBarHideOnKeyboard: true,
        headerShown: false,
        animation: 'none',

        tabBarStyle: styles.tabbarContainer,
        tabBarActiveTintColor: theme.colors.brandHover,
        tabBarInactiveTintColor: theme.colors.foreground,
        tabBarLabelStyle: { ...globalTextStyles },
      })}
    >
      <BottomTab.Screen
        name={HOME}
        component={HomeScreen}
        options={{
          tabBarLabel: t('navigation.home'),

          tabBarIcon: ({ color, size }) => (
            <View style={styles.activeTabBackground}>
              <Icon type="ant" name="home" size={size} color={color} />
            </View>
          ),
        }}
      />

      <BottomTab.Screen
        name={RECORDINGS}
        component={ClubsScreen}
        options={{
          tabBarShowLabel: true,
          tabBarLabel: t('navigation.clubs'),
          headerTitle: t('navigation.clubs'),

          headerShown: true,

          headerSearchBarOptions: true,

          // ✅ Set header background color
          headerStyle: {
            borderBottomWidth: 1,

            borderBottomColor: theme.colors.grey,
            backgroundColor: theme.colors.background, // Replace with your desired color
          },

          // ✅ Optional: set header title text color
          headerTintColor: theme.colors.foreground,

          tabBarIcon: ({ size, color }) => (
            <View style={styles.activeTabBackground}>
              <Icon
                type="material-community"
                name="shield-home"
                size={size}
                color={color}
              />
            </View>
          ),
        }}
      />

      <BottomTab.Screen
        name={SETTINGS}
        component={SettingsNavigator}
        options={{
          tabBarShowLabel: true,
          tabBarLabel: t('navigation.info'),

          tabBarIcon: ({ color, size }) => (
            <View style={styles.activeTabBackground}>
              <Icon type="feather" name="settings" size={size} color={color} />
            </View>
          ),
        }}
      />
    </BottomTab.Navigator>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    activeTabBackground: {
      justifyContent: 'center',
      alignItems: 'center',
    },

    tabbarContainer: {
      backgroundColor: theme.colors.primary,
      borderTopWidth: 0, // sizes of height are important to not have layout shift
      height: 60,

      maxHeight: 60,
      minHeight: 60,
    },
  });
