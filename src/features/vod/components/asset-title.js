import React from 'react';
import { useTheme } from '@rneui/themed';
import { StyleSheet, Text } from 'react-native';
import { material, systemWeights } from 'react-native-typography';
import { globalTextStyles } from '@src/utils/global-text-styles';

export const AssetTitle = ({ item }) => {
  const { theme } = useTheme();

  const styles = createStyles({ theme });

  return (
    <Text style={[styles.assetItemTitle]} numberOfLines={1}>
      {item?.title || item?.name}
    </Text>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    assetItemTitle: {
      marginVertical: theme.spacing.sm,
      marginHorizontal: theme.spacing.sm,
      ...systemWeights.light,
      ...material.body1,
      color: theme.colors.foreground,
      width: '90%',

      ...globalTextStyles,
    },
  });
