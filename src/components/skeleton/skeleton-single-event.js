import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Skeleton, useTheme } from '@rneui/themed';

export const SkeletonSingleEvent = () => {
  const { theme } = useTheme();
  const styles = createStyles({ theme });

  return (
    <View style={styles.container}>
      <Card containerStyle={styles.card}>
        <Skeleton width="60%" height={20} style={styles.skeleton} />
        <Skeleton width="80%" height={120} style={styles.skeleton} />
        <Skeleton width="40%" height={40} style={styles.skeleton} />
        <Skeleton width="100%" height={20} style={styles.skeleton} />
        <Skeleton width="100%" height={20} style={styles.skeleton} />
        <Skeleton width="100%" height={20} style={styles.skeleton} />
        <Skeleton width="100%" height={20} style={styles.skeleton} />
      </Card>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    card: {
      backgroundColor: 'transparent',
      padding: theme.spacing.lg,
      justifyContent: 'space-between',
      borderWidth: 0,
    },
    skeleton: {
      marginVertical: theme.spacing.md,
      borderRadius: theme.spacing.sm,
    },

    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
      position: 'relative', // Make sure this container is relative for absolute children
    },
  });
