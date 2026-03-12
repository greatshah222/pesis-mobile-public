import AsyncStorage from '@react-native-async-storage/async-storage';

import { useTheme } from '@rneui/themed';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import { CastButton } from 'react-native-google-cast';
import { createStackNavigator } from '@react-navigation/stack';

import {
  CLUB,
  EVENT,
  EVENT_CATEGORY,
  EVENT_VIDEO,
  LANGUAGE,
  LIVE_EVENT,
  MAIN,
  ONBOARDING,
  SEARCH,
  SUBSCRIPTION,
  THEME,
  VIDEO,
} from '@src/constants/routeNames';

// import {AssetDetailScreen} from "@src/screens/AssetDetailScreen";

import { BottomNavigator } from '@src/navigations/BottomNavigator';
import { ClubScreen } from '@src/screens/club-screen';
import { LanguageScreen } from '@src/screens/Settings/LanguageScreen';
import SubscriptionScreen from '@src/screens/Settings/SubscriptionScreen';
import { EventDetailScreen } from '@src/screens/event-detail-screen';
import { VideoScreen } from '@src/screens/video-screen';
import { LiveEventScreen } from '@src/screens/live-event-screen';
import { EventCategoriesScreen } from '@src/screens/event-categories-screen';
import { OnboardingScreen } from '@src/screens/onboarding-screen';
import { VodEventScreen } from '@src/screens/vod-event-screen';
import { SearchScreen } from '@src/screens/search-screen';
import { ThemeScreen } from '@src/screens/Settings/theme-screen';
import { globalTextStyles } from '@src/utils/global-text-styles';

const Stack = createStackNavigator();

export default function MainNavigator() {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const [isAppFirstLaunched, setIsAppFirstLaunched] = useState(null);

  useEffect(() => {
    const fetchInfo = async () => {
      const appData = await AsyncStorage.getItem('isAppFirstLaunched');

      if (appData == null) {
        setIsAppFirstLaunched(true);
      } else {
        setIsAppFirstLaunched(false);
      }
    };
    fetchInfo();
  }, []);

  return (
    isAppFirstLaunched != null && (
      <Stack.Navigator
        screenOptions={() => ({
          headerShown: false,

          animation: 'none', // this is very important
        })}
        initialRouteName={isAppFirstLaunched ? MAIN : MAIN}
      >
        {/* // bottom tab */}
        <Stack.Screen
          name={MAIN}
          component={BottomNavigator}
          options={{
            headerShown: false,
          }}
        />
        {/* // other screen */}

        <Stack.Screen
          name={CLUB}
          component={ClubScreen}
          options={{
            headerShown: true,
            headerSearchBarOptions: false,
            headerBackTitleStyle: {
              color: theme.colors.white,
              ...globalTextStyles,
            },

            headerTitleStyle: {
              ...globalTextStyles,
            },

            headerBackTitle: t('shared.back'), // ✅ Set a custom back button title
            headerBackTitleVisible: true, // iOS only (default is true)

            // ✅ Set header background color
            headerStyle: {
              // borderBottomWidth: 1,

              borderBottomColor: theme.colors.grey,
              backgroundColor: theme.colors.background, // Replace with your desired color
            },

            // ✅ Optional: set header title text color
            headerTintColor: theme.colors.foreground,
          }}
        />

        <Stack.Screen
          name={VIDEO}
          component={VideoScreen}
          options={{
            headerShown: true,
            headerSearchBarOptions: false,
            headerBackTitleStyle: {
              color: theme.colors.white,
              ...globalTextStyles,
            },

            headerTitleStyle: {
              ...globalTextStyles,
            },

            headerBackTitle: t('shared.back'), // ✅ Set a custom back button title
            headerBackTitleVisible: true, // iOS only (default is true)

            // ✅ Set header background color
            headerStyle: {
              height: 50,

              backgroundColor: theme.colors.black, // Replace with your desired color
            },
            headerTitle: '',

            // ✅ Optional: set header title text color
            headerTintColor: theme.colors.white,

            headerRight: () => (
              <CastButton
                style={{
                  width: 24,
                  height: 24,
                }}
                tintColor={theme.colors.white}
              />
            ),
          }}
        />

        <Stack.Screen
          name={LIVE_EVENT}
          component={LiveEventScreen}
          options={{
            headerShown: true,
            headerSearchBarOptions: false,

            headerBackTitleStyle: {
              color: theme.colors.white,
              ...globalTextStyles,
            },

            headerTitleStyle: {
              ...globalTextStyles,
            },

            headerBackTitle: t('shared.back'), // ✅ Set a custom back button title
            headerBackTitleVisible: true, // iOS only (default is true)

            // ✅ Set header background color
            headerStyle: {
              height: 50,

              backgroundColor: theme.colors.black, // Replace with your desired color
            },
            headerTitle: '',

            // ✅ Optional: set header title text color
            headerTintColor: theme.colors.white,

            headerRight: () => (
              <CastButton
                style={{
                  width: 24,
                  height: 24,
                }}
                tintColor={theme.colors.white}
              />
            ),
          }}
        />
        <Stack.Screen
          name={EVENT_VIDEO}
          component={VodEventScreen}
          options={{
            headerShown: true,
            headerSearchBarOptions: false,

            headerBackTitleStyle: {
              color: theme.colors.white,
              ...globalTextStyles,
            },

            headerTitleStyle: {
              ...globalTextStyles,
            },

            headerBackTitle: t('shared.back'), // ✅ Set a custom back button title
            headerBackTitleVisible: true, // iOS only (default is true)

            // ✅ Set header background color
            headerStyle: {
              height: 50,

              backgroundColor: theme.colors.black, // Replace with your desired color
            },
            headerTitle: '',

            // ✅ Optional: set header title text color
            headerTintColor: theme.colors.white,

            headerRight: () => (
              <CastButton
                style={{
                  width: 24,
                  height: 24,
                }}
                tintColor={theme.colors.white}
              />
            ),
          }}
        />
        <Stack.Screen
          name={EVENT_CATEGORY}
          component={EventCategoriesScreen}
          options={{
            headerShown: true,
            headerSearchBarOptions: false,

            headerBackTitleStyle: {
              color: theme.colors.white,
              ...globalTextStyles,
            },

            headerTitleStyle: {
              ...globalTextStyles,
            },

            headerBackTitle: t('shared.back'), // ✅ Set a custom back button title
            headerBackTitleVisible: true, // iOS only (default is true)

            // ✅ Set header background color
            headerStyle: {
              borderBottomWidth: 1,

              borderBottomColor: theme.colors.grey,
              backgroundColor: theme.colors.background, // Replace with your desired color
            },

            // ✅ Optional: set header title text color
            headerTintColor: theme.colors.foreground,
          }}
        />

        <Stack.Screen
          name={SEARCH}
          component={SearchScreen}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen component={OnboardingScreen} name={ONBOARDING} />

        <Stack.Screen
          name={LANGUAGE}
          component={LanguageScreen}
          options={{
            headerShown: true,
            headerBackTitle: t('shared.back'), // ✅ Set a custom back button title

            headerBackTitleStyle: {
              color: theme.colors.white,
              ...globalTextStyles,
            },

            headerTitleStyle: {
              ...globalTextStyles,
            },

            headerBackgroundContainerStyle: {
              backgroundColor: theme.colors.background,
            },
            headerStyle: {
              backgroundColor: theme.colors.background,
            },
            headerTitle: t('languageScreen.changeLanguage'),
            headerTintColor: theme.colors.foreground,
          }}
        />

        <Stack.Screen
          name={THEME}
          component={ThemeScreen}
          options={{
            headerShown: true,
            headerBackTitle: t('shared.back'), // ✅ Set a custom back button title

            headerBackTitleStyle: {
              color: theme.colors.white,
              ...globalTextStyles,
            },

            headerTitleStyle: {
              ...globalTextStyles,
            },

            headerBackgroundContainerStyle: {
              backgroundColor: theme.colors.background,
            },
            headerStyle: {
              backgroundColor: theme.colors.background,
            },
            headerTitle: t('themeScreen.changeTheme'),
            headerTintColor: theme.colors.foreground,
          }}
        />
        <Stack.Screen
          name={SUBSCRIPTION}
          component={SubscriptionScreen}
          options={{
            headerShown: true,
            headerBackTitle: t('shared.back'), // ✅ Set a custom back button title

            headerBackTitleStyle: {
              color: theme.colors.white,
              ...globalTextStyles,
            },

            headerTitleStyle: {
              ...globalTextStyles,
            },

            headerBackgroundContainerStyle: {
              backgroundColor: theme.colors.background,
            },
            headerStyle: {
              backgroundColor: theme.colors.background,
            },
            headerTitle: t('subscriptionScreen.title'),
            headerTintColor: theme.colors.foreground,
          }}
        />

        <Stack.Screen
          name={EVENT}
          component={EventDetailScreen}
          options={{
            headerShown: true,
            headerSearchBarOptions: false,
            headerBackTitleStyle: {
              color: theme.colors.white,
              ...globalTextStyles,
            },

            headerTitleStyle: {
              ...globalTextStyles,
            },

            headerBackTitle: t('shared.back'), // ✅ Set a custom back button title
            headerBackTitleVisible: true, // iOS only (default is true)

            // ✅ Set header background color
            headerStyle: {
              borderBottomWidth: 1,

              borderBottomColor: theme.colors.grey,
              backgroundColor: theme.colors.background, // Replace with your desired color
            },

            // ✅ Optional: set header title text color
            headerTintColor: theme.colors.foreground,
          }}
        />
      </Stack.Navigator>
    )
  );
}
