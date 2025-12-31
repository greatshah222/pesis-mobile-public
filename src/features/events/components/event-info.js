import React from 'react';

import { Icon, useTheme } from '@rneui/themed';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { material, systemWeights } from 'react-native-typography';

import { EVENT_TYPE } from '@src/constants/action';
import { findEventType } from '@src/utils/findEventType';
import { globalTextStyles } from '@src/utils/global-text-styles';

const formatTime = timestamp => {
  return new Date(timestamp).toLocaleString('fi-FI', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const EventInfo = ({ game }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const styles = createStyles({ theme });

  const currentStreamer = game?.currentOrganization?.name;
  const currentEventType = findEventType(game);

  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Icon
          name="clock"
          type="feather"
          size={18}
          color={theme.colors.foreground}
        />
        <Text style={styles.infoText}>{formatTime(game.startTimePublic)}</Text>
      </View>

      {game.venueLocationName ? (
        <View style={styles.infoContainer}>
          <Icon
            name="map-pin"
            type="feather"
            size={18}
            color={theme.colors.foreground}
          />
          <Text style={styles.infoText}>
            {game.venueLocationName}{' '}
            {game.venueName ? `, ${game?.venueName}` : null}
          </Text>
        </View>
      ) : null}

      {currentStreamer ? (
        <View style={styles.infoContainer}>
          <Icon
            name="video"
            type="feather"
            size={18}
            color={theme.colors.foreground}
          />
          <Text style={styles.infoText}>{currentStreamer}</Text>
        </View>
      ) : null}

      {currentEventType === EVENT_TYPE.live ? (
        <View style={styles.infoContainer}>
          <Icon
            name="tv"
            type="feather"
            size={18}
            color={theme.colors.foreground}
          />
          <Text style={styles.infoText}>{t('event.liveStreamAvailable')}</Text>
        </View>
      ) : null}

      <View style={styles.infoContainer}>
        <Icon
          name="clock"
          type="feather"
          size={18}
          color={theme.colors.foreground}
        />
        <Text style={styles.infoText}>
          {t('event.duration')}: {Math.floor(game.durationPublic / 60)}{' '}
          {t('eventScreen.upcomingEvent.minutes')}
        </Text>
      </View>

      {game.description?.en_US ? (
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionTitle}>{t('event.description')}</Text>
          <Text style={styles.descriptionText}>{game.description.en_US}</Text>
        </View>
      ) : null}
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      marginVertical: theme.spacing.md,
    },
    infoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: theme.spacing.md,
      gap: theme.spacing.md,
    },
    infoText: {
      ...material.body2,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },

    watchButtonContainer: {
      marginTop: theme.spacing.lg,
    },

    descriptionContainer: {
      marginTop: theme.spacing.lg,
    },
    descriptionTitle: {
      ...material.body2,
      ...systemWeights.bold,
      color: theme.colors.foreground,
      marginBottom: theme.spacing.sm,
      ...globalTextStyles,
    },
    descriptionText: {
      ...material.body2,
      ...systemWeights.light,
      color: theme.colors.foreground,
      lineHeight: 20,
      ...globalTextStyles,
    },
  });
