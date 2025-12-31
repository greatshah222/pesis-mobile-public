import React from 'react';
import CountDown from 'react-native-countdown-component';

import { useTheme } from '@rneui/themed';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { TeamsInfo } from '@src/features/events/components/teams-info';
import { EventInfo } from '@src/features/events/components/event-info';
import { calculateRemainingTimeInSeconds } from '@src/features/events/utils';

// https://github.com/talalmajali/react-native-countdown-component/issues/123

export const UpcomingEvent = ({ game, currentOrganization }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const styles = createStyles({ theme });

  return (
    <View style={styles.container}>
      <TeamsInfo game={game} />
      <CountDown
        until={calculateRemainingTimeInSeconds(game?.startTime)}
        onFinish={() => alert('Please refresh the page')} // FIX ME TODO
        size={30}
        digitStyle={{
          backgroundColor: theme.colors.grey,
        }}
        digitTxtStyle={{
          color: theme.colors.foreground,
        }}
        timeLabelStyle={{
          color: theme.colors.foreground,
        }}
        timeLabels={{
          d: t('eventScreen.upcomingEvent.days'),
          h: t('eventScreen.upcomingEvent.hours'),
          m: t('eventScreen.upcomingEvent.minutes'),
          s: t('eventScreen.upcomingEvent.seconds'),
        }}
      />
      <EventInfo game={game} currentOrganization={currentOrganization} />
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
    },
  });
