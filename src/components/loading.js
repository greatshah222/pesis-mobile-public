import React from "react";

import {useTheme} from "@rneui/themed";
import {ActivityIndicator, View} from "react-native";

export const Loading = () => {
  const {theme} = useTheme();

  return (
    <View
      className={"flex-1 justify-center items-center"}
      style={{
        backgroundColor: theme.colors.background,
      }}>
      <ActivityIndicator animating color={theme.colors.foreground} />
    </View>
  );
};
