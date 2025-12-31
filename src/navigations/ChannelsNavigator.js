import React from "react";
import {useTheme} from "@rneui/themed";
import {createStackNavigator} from "@react-navigation/stack";

import {ChannelScreen} from "@src/screens/ChannelScreen";
import {ChannelsScreen} from "@src/screens/ChannelsScreen";
import {CHANNEL, CHANNELS_STACK} from "@src/constants/routeNames";

export const ChannelsNavigator = () => {
  const ChannelsStack = createStackNavigator();

  const {theme} = useTheme();

  return (
    <ChannelsStack.Navigator
      screenOptions={{
        headerShown: false,

        cardStyle: {backgroundColor: theme.colors.background},
      }}
      initialRouteName={CHANNELS_STACK}>
      <ChannelsStack.Screen name={CHANNELS_STACK} component={ChannelsScreen} />
      <ChannelsStack.Screen
        name={CHANNEL}
        component={ChannelScreen}
        options={{
          headerTitle: "",
        }}
      />
    </ChannelsStack.Navigator>
  );
};
