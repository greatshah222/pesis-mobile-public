import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Skeleton, useTheme } from '@rneui/themed';

export const SkeletonEvent = () => {
  const { theme } = useTheme();
  const styles = createStyles({ theme });

  return (
    <View style={styles.card}>
      <View style={styles.logoRow}>
        <View style={styles.teamColumn}>
          <Skeleton animation="wave" style={styles.teamImage} />
          <Skeleton
            animation="wave"
            width={80}
            height={10}
            style={styles.teamName}
          />
        </View>

        <View style={styles.vsContainer}>
          <Skeleton animation="wave" width={20} height={20} />
        </View>

        <View style={styles.teamColumn}>
          <Skeleton animation="wave" style={styles.teamImage} />
          <Skeleton
            animation="wave"
            width={80}
            height={10}
            style={styles.teamName}
          />
        </View>
      </View>

      <View style={styles.infoContainer}>
        <Skeleton
          animation="wave"
          width={200}
          height={16}
          style={styles.title}
        />
        <Skeleton
          animation="wave"
          width={120}
          height={10}
          style={styles.date}
        />
      </View>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    card: {
      width: 320,
      height: 203,
      backgroundColor: theme.colors.white,
      borderRadius: theme.spacing.sm,
      padding: theme.spacing.lg,
      justifyContent: 'space-between',
      borderWidth: theme.spacing.xs,
      borderColor: theme.colors.grey,
    },
    logoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-evenly',
    },
    teamColumn: {
      alignItems: 'center',
      width: 110,
    },
    teamImage: {
      width: 90,
      height: 90,
      borderRadius: theme.spacing.sm,
    },
    teamName: {
      marginTop: theme.spacing.sm,
    },
    vsContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      width: 40,
      height: 40,
    },
    infoContainer: {
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    title: {
      borderRadius: theme.spacing.sm,
    },
    date: {
      borderRadius: theme.spacing.sm,
    },
  });
