import React, { useLayoutEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, useTheme } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';

import { EVENT_TYPE } from '@src/constants/action';
import { findEventType } from '@src/utils/findEventType';
import { PastEvent } from '@src/features/events/components/past-event';
import { LiveEvent } from '@src/features/events/components/live-event';
import { EventAction } from '@src/features/events/components/event-action';
import { UpcomingEvent } from '@src/features/events/components/upcoming-event';
import { EventRecordings } from '@src/features/events/components/event-recordings';

export const SingleEvent = ({ game, eventAccessData }) => {
  const { theme } = useTheme();

  const navigation = useNavigation();

  const styles = createStyles({ theme });

  const currentEventType = findEventType(game);

  const recordings = game?.event?.recordings;

  const { ticketAccessgranted, locationGranted } = eventAccessData ?? {};

  let content;

  if (currentEventType === EVENT_TYPE.upcoming) {
    content = <UpcomingEvent game={game} />;
  }
  if (currentEventType === EVENT_TYPE.past) {
    content = <PastEvent game={game} />;
  }
  if (currentEventType === EVENT_TYPE.live) {
    content = <LiveEvent game={game} />;
  }

  useLayoutEffect(() => {
    navigation.setOptions({
      title: `${game?.name?.['en_US']}`,
    });
  }, [game?.name, navigation]);
  return (
    <>
      <Card containerStyle={styles.card}>
        {content}

        <EventAction game={game} eventAccessData={eventAccessData} />
      </Card>
      <View className="app-container">
        {currentEventType === EVENT_TYPE.past &&
          recordings?.length > 1 &&
          ticketAccessgranted &&
          locationGranted && (
            <EventRecordings recordings={recordings} game={game} />
          )}
      </View>
    </>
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
  });
