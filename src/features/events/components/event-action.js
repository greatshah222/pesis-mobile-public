import React from 'react';

import { StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Card, Skeleton, useTheme } from '@rneui/themed';
import { material, systemWeights } from 'react-native-typography';

import { openLink } from '@src/utils/linkUtils';
import { findEventType } from '@src/utils/findEventType';
import { useNavigation } from '@react-navigation/native';
import { EXTERNAL_LINKS } from '@src/organization-config';
import { globalTextStyles } from '@src/utils/global-text-styles';
import { EVENT_VIDEO, LIVE_EVENT } from '@src/constants/routeNames';
import { DEFAULT_LANGUAGE, EVENT_TYPE } from '@src/constants/action';
import { useGetOrganization } from '@src/features/organization/api/use-get-organization';

const TicketButtonSkeleton = () => {
  const { theme } = useTheme();

  return (
    <Skeleton
      animation="wave"
      width={'100%'} // adjust to match your button's width
      height={45} // adjust to match your button's height
      style={{
        borderRadius: theme.spacing.sm,
      }}
    />
  );
};

export const EventAction = ({ game, eventAccessData }) => {
  const currentEventType = findEventType(game);
  const navigation = useNavigation();

  const { theme } = useTheme();
  const styles = createStyles({ theme });

  const { t } = useTranslation();

  const { data, isLoading } = useGetOrganization();

  const { ticketAccessgranted, locationGranted, isPaidEvent } =
    eventAccessData ?? {};

  const hasResolvedAccessData =
    typeof ticketAccessgranted === 'boolean' &&
    typeof locationGranted === 'boolean' &&
    typeof isPaidEvent === 'boolean';

  if (isLoading) {
    return <TicketButtonSkeleton />;
  }

  // Fail closed: do not expose watch actions unless access flags are explicit.
  if (!hasResolvedAccessData) {
    return (
      <Card containerStyle={styles.card}>
        <Text style={styles.text}>{t('event.noLocationAccess')}</Text>
      </Card>
    );
  }

  const metadata = {
    title: game?.name?.[DEFAULT_LANGUAGE],
    description: game?.description?.[DEFAULT_LANGUAGE],
    imageUri: game?.event?.thumbnailImage,
  };

  const currentOrganization = data?.organization?.subOrganizations?.find(
    el => el?.organizationId * 1 === game?.organizationId * 1,
  );

  const secret = currentOrganization?.secret;

  if (!locationGranted) {
    return (
      <Card containerStyle={styles.card}>
        <Text style={styles.text}>{t('event.noLocationAccess')} </Text>
      </Card>
    );
  }

  if (!ticketAccessgranted && isPaidEvent) {
    return (
      <Button
        title={t('event.buyTicket')}
        icon={{ name: 'ticket', type: 'entypo', color: 'white' }}
        containerStyle={styles.watchButtonContainer}
        titleStyle={{
          ...globalTextStyles,
        }}
        size="lg"
        radius="sm"
        onPress={() => {
          openLink(
            `${EXTERNAL_LINKS.website}/event/${game?.organizationId}/${game?.eventId}`,
          );
        }}
      />
    );
  }

  if (currentEventType === EVENT_TYPE.past) {
    const firstRecording = game?.event?.recordings?.find(el => el?.isPublic);

    if (!firstRecording) {
      return (
        <Card containerStyle={styles.card}>
          <Text style={styles.text}>{t('event.noRecording')}</Text>
        </Card>
      );
    }

    const handleWatchPress = () => {
      navigation.navigate(EVENT_VIDEO, {
        organizationId: game?.organizationId,
        assetId: firstRecording?.assetId,
        createdBy: null, // WHO CREATED THIS VIDEO
        secret,
        initialMetadata: metadata,
        eventId: game?.eventId,
        groupsInfo: null,
      });
    };

    return (
      <Button
        title={t('event.watchMatch')}
        icon={{ name: 'play-circle', type: 'feather', color: 'white' }}
        containerStyle={styles.watchButtonContainer}
        titleStyle={{
          ...globalTextStyles,
        }}
        size="lg"
        radius="sm"
        onPress={handleWatchPress}
      />
    );
  }

  if (currentEventType === EVENT_TYPE.live) {
    const handleWatchPress = () => {
      navigation.navigate(LIVE_EVENT, {
        organizationId: game?.organizationId,
        serviceId: game?.event?.serviceId,

        initialMetadata: metadata,
        eventId: game?.eventId,
      });
    };

    return (
      <Button
        title={t('event.watchLiveMatch')}
        icon={{ name: 'play-circle', type: 'feather', color: 'white' }}
        containerStyle={styles.watchButtonContainer}
        titleStyle={{
          ...globalTextStyles,
        }}
        size="lg"
        radius="sm"
        onPress={handleWatchPress}
      />
    );
  }

  return null;
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    card: {
      backgroundColor: 'transparent',
      borderRadius: theme.spacing.sm,
      padding: theme.spacing.lg,
      shadowColor: theme.colors.grey,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.2,
      shadowRadius: theme.spacing.lg,
      elevation: theme.spacing.lg,
      justifyContent: 'space-between',
      borderWidth: theme.spacing.xs,
      borderColor: theme.colors.grey,
    },

    text: {
      ...material.body1,
      ...systemWeights.bold,
      color: theme.colors.foreground,
      textAlign: 'center',
      ...globalTextStyles,
    },

    watchButtonContainer: {
      marginTop: theme.spacing.lg,
    },
  });
