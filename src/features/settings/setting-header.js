import React from 'react';

import { useTheme } from '@rneui/themed';
import { StyleSheet, Text, View } from 'react-native';
import { systemWeights, material } from 'react-native-typography';

import { globalTextStyles } from '@src/utils/global-text-styles';

export const SettingHeader = ({ title, subtitle }) => {
  const { theme } = useTheme();
  const styles = createStyles({ theme });

  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.subtitle}>{subtitle} </Text>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    header: {
      paddingLeft: theme.spacing.lg,
      paddingRight: theme.spacing.lg,
      marginBottom: theme.spacing.md,
    },
    title: {
      ...material.headline,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
    subtitle: {
      ...systemWeights.bold,
      ...material.subheading,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
  });
