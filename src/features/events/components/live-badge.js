import { useTheme } from '@rneui/themed';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { material, systemWeights } from 'react-native-typography';

import { globalTextStyles } from '@src/utils/global-text-styles';

export const LiveBadge = () => {
  const { theme } = useTheme();
  const styles = createStyles({ theme });
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.3,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [scaleAnim]);

  return (
    <Animated.View
      style={[styles.liveBadge, { transform: [{ scale: scaleAnim }] }]}
    >
      <Text style={styles.liveText}>LIVE</Text>
    </Animated.View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    liveBadge: {
      position: 'absolute',
      top: theme.spacing.md,
      right: theme.spacing.md,
      backgroundColor: theme.colors.error,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.spacing.sm,
      zIndex: theme.spacing.md,
    },
    liveText: {
      ...material.caption,
      ...systemWeights.bold,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
  });
