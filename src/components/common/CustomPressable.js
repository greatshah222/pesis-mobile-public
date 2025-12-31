import React from "react";

import {StyleSheet, Pressable} from "react-native";

const CustomPressable = ({children, style, onPress, disabled, className}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={className}
      style={({pressed}) => [pressed && styles.pressed, style]}>
      {children}
    </Pressable>
  );
};

export default CustomPressable;

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.5,
  },
});
