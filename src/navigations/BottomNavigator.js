import React from 'react';
import { useTranslation } from 'react-i18next';
import { Icon, useTheme } from '@rneui/themed';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { CustomSVGIcon } from '@src/assets/icons';
import { HomeScreen } from '@src/screens/home-screen';
import { ClubsScreen } from '@src/screens/clubs-screen';
import { globalTextStyles } from '@src/utils/global-text-styles';
import {
  LEAGUE_BOTTOM_TABS,
  ORGANIZATION_BOTTOM_TABS,
} from '@src/organization-config';
import { HOME, RECORDINGS, SETTINGS } from '@src/constants/routeNames';
import { SettingsNavigator } from '@src/navigations/SettingsNavigator';
import { ClubPage } from '@src/features/organization/components/club-page';
import { LeaguePage } from '@src/features/leagues/components/league-page';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const FALLBACK_TAB_ICON = {
  kind: 'icon',
  type: 'material-community',
  name: 'shield-home',
};

const SHARED_STYLES = StyleSheet.create({
  activeTabBackground: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const resolveTabIcon = tab => {
  if (tab?.icon) {
    if (tab?.icon?.kind === 'svg' && !tab?.icon?.xml && tab?.logo) {
      return {
        ...tab.icon,
        xml: tab.logo,
      };
    }

    return tab.icon;
  }

  if (tab?.logo) {
    return {
      kind: 'svg',
      xml: tab.logo,
    };
  }

  return FALLBACK_TAB_ICON;
};

const TabBarIconContent = ({ icon, color, size }) => {
  if (icon?.kind === 'svg') {
    return (
      <CustomSVGIcon
        name={icon?.name}
        xml={icon?.xml}
        color={color}
        size={size}
      />
    );
  }

  return (
    <Icon
      type={icon?.type || FALLBACK_TAB_ICON.type}
      name={icon?.name || FALLBACK_TAB_ICON.name}
      size={size}
      color={color}
    />
  );
};

const TabBarIcon = ({ icon, color, size }) => (
  <View style={SHARED_STYLES.activeTabBackground}>
    <TabBarIconContent icon={icon} color={color} size={size} />
  </View>
);

const createTabBarIcon = icon => {
  const resolvedIcon = icon || FALLBACK_TAB_ICON;

  function TabBarIconRenderer({ color, size }) {
    return <TabBarIcon icon={resolvedIcon} color={color} size={size} />;
  }

  return TabBarIconRenderer;
};

const HOME_TAB_BAR_ICON = createTabBarIcon({
  kind: 'icon',
  type: 'ant',
  name: 'home',
});

const RECORDINGS_TAB_BAR_ICON = createTabBarIcon({
  kind: 'icon',
  type: 'material-community',
  name: 'shield-home',
});

const SETTINGS_TAB_BAR_ICON = createTabBarIcon({
  kind: 'icon',
  type: 'feather',
  name: 'settings',
});

const FALLBACK_TAB_BAR_ICON = createTabBarIcon(FALLBACK_TAB_ICON);

const ORGANIZATION_TAB_ICONS = ORGANIZATION_BOTTOM_TABS.reduce((acc, tab) => {
  const routeName = `ORG_${tab?.organizationId}`;
  acc[routeName] = createTabBarIcon(resolveTabIcon(tab));
  return acc;
}, {});

const LEAGUE_TAB_ICONS = LEAGUE_BOTTOM_TABS.reduce((acc, tab) => {
  const routeName = `LEAGUE_${tab?.leagueId}`;
  acc[routeName] = createTabBarIcon(resolveTabIcon(tab));
  return acc;
}, {});

const OrganizationTabScreen = ({ route }) => {
  const { organizationId, bannerGroupItemId, showHeader } = route?.params || {};

  return (
    <ClubPage
      showHeader={showHeader}
      organizationId={organizationId}
      bannerGroupItemId={bannerGroupItemId}
    />
  );
};

const LeagueTabScreen = ({ route }) => {
  const { leagueId, bannerGroupItemId } = route?.params || {};

  return (
    <LeaguePage leagueId={leagueId} bannerGroupItemId={bannerGroupItemId} />
  );
};

export const BottomNavigator = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const styles = createStyles({ theme, bottomInset: insets.bottom });

  const BottomTab = createBottomTabNavigator();

  console.log('insets', insets);
  console.log('bishal');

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
          tabBarIcon: HOME_TAB_BAR_ICON,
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
          headerStyle: {
            borderBottomWidth: 1,
            borderBottomColor: theme.colors.grey,
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.foreground,
          tabBarIcon: RECORDINGS_TAB_BAR_ICON,
        }}
      />

      {ORGANIZATION_BOTTOM_TABS.map(tab => (
        // Only dynamic organization screens are generated via config.
        <BottomTab.Screen
          key={tab?.key || `ORG_${tab?.organizationId}`}
          name={`ORG_${tab?.organizationId}`}
          component={OrganizationTabScreen}
          initialParams={{
            showHeader: true,
            organizationId: tab?.organizationId,
            secret: tab?.secret,
            bannerGroupItemId: tab?.bannerGroupItemId,
            clubName: tab?.label,
          }}
          options={{
            tabBarShowLabel: true,
            tabBarLabel: tab?.label,
            tabBarIcon:
              ORGANIZATION_TAB_ICONS[`ORG_${tab?.organizationId}`] ||
              FALLBACK_TAB_BAR_ICON,
          }}
        />
      ))}

      {LEAGUE_BOTTOM_TABS.map(tab => (
        <BottomTab.Screen
          key={tab?.key || `LEAGUE_${tab?.leagueId}`}
          name={`LEAGUE_${tab?.leagueId}`}
          component={LeagueTabScreen}
          initialParams={{
            leagueId: tab?.leagueId,
            bannerGroupItemId: tab?.bannerGroupItemId,
            title: tab?.title,
          }}
          options={{
            tabBarShowLabel: true,
            tabBarLabel: tab?.title,
            tabBarIcon:
              LEAGUE_TAB_ICONS[`LEAGUE_${tab?.leagueId}`] ||
              FALLBACK_TAB_BAR_ICON,
          }}
        />
      ))}

      <BottomTab.Screen
        name={SETTINGS}
        component={SettingsNavigator}
        options={{
          tabBarShowLabel: true,
          tabBarLabel: t('navigation.info'),
          tabBarIcon: SETTINGS_TAB_BAR_ICON,
        }}
      />
    </BottomTab.Navigator>
  );
};

const createStyles = ({ theme, bottomInset }) =>
  StyleSheet.create({
    // tabbarContainer: {
    //   backgroundColor: theme.colors.primary,
    //   borderTopWidth: 0, // sizes of height are important to not have layout shift
    //   height: 60,

    //   maxHeight: 60,
    //   minHeight: 60,
    // },

    tabbarContainer: {
      backgroundColor: theme.colors.background,
      borderTopWidth: 0, // sizes of height are important to not have layout shift
      height: 60 + bottomInset,
      paddingBottom: bottomInset > 0 ? bottomInset : theme.spacing.xs,
      paddingTop: theme.spacing.xs,
    },
  });
