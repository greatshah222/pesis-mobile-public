import React from "react";
import {useTheme} from "@rneui/themed";
import {StyleSheet, View} from "react-native";

import {Dot} from "@src/features/onboarding/components/dot";

export const Pagination = ({data, x}) => {
  const {theme} = useTheme();
  const styles = createStyles({theme});

  return (
    <View style={styles.paginationContainer}>
      {data.map((_, index) => {
        return <Dot index={index} x={x} key={index} />;
      })}
    </View>
  );
};

const createStyles = ({theme}) =>
  StyleSheet.create({
    paginationContainer: {
      flexDirection: "row",
      height: theme.spacing.xl,
      justifyContent: "center",
      alignItems: "center",
    },
  });
