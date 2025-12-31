import React from "react";
import {useTheme} from "@rneui/themed";
import {createStackNavigator} from "@react-navigation/stack";

import {SETTINGS_STACK} from "@src/constants/routeNames";
import {SettingsScreen} from "@src/screens/Settings/settings-screen";

export const SettingsNavigator = () => {
  const SettingStack = createStackNavigator();
  const {theme} = useTheme();

  return (
    <SettingStack.Navigator
      screenOptions={{
        headerShown: false,
        // the screen background color is primary
        cardStyle: {backgroundColor: theme.colors.background},
      }}
      initialRouteName={SETTINGS_STACK}>
      {/* /// whatever comes first will be shown first ->the other optionis to have initialRouteName in above screenOptions */}
      <SettingStack.Screen name={SETTINGS_STACK} component={SettingsScreen} />
      {/* <SettingStack.Screen name={PROFILE} component={ProfileScreen} />
      <SettingStack.Screen name={LANGUAGE} component={LanguageScreen} />
      <SettingStack.Screen name={SUBSCRIPTION} component={SubscriptionScreen} /> */}
    </SettingStack.Navigator>
  );
};
