import {StyleSheet, Text, View} from "react-native";
import React from "react";
import {useTheme} from "@rneui/themed";

const Test = () => {
  const {theme} = useTheme();

  return (
    <View
      style={{
        backgroundColor: theme.colors.background,
      }}
      className="flex-1 justify-center items-center w-full">
      <Text className="text-red-500">Test</Text>
    </View>
  );
};

export default Test;

const styles = StyleSheet.create({});
