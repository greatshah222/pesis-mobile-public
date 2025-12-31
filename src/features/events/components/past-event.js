import React from 'react';

import { useTheme } from '@rneui/themed';
import { StyleSheet, View } from 'react-native';

import { TeamsInfo } from '@src/features/events/components/teams-info';
import { EventInfo } from '@src/features/events/components/event-info';

export const PastEvent = ({ game }) => {
  const { theme } = useTheme();

  const styles = createStyles({ theme });

  return (
    <View style={styles.container}>
      <TeamsInfo game={game} />
      <EventInfo game={game} />
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      maxWidth: 600,
      marginLeft: 'auto', // Center horizontally by pushing to the right
      marginRight: 'auto',
      width: '100%',

      flex: 1,
      marginVertical: theme.spacing.lg,
    },
  });
