import Orientation from 'react-native-orientation-locker';

import { useTheme } from '@rneui/themed';
import { StyleSheet, View } from 'react-native';
import React, { useCallback } from 'react';
import { stripHtml } from 'string-strip-html';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useRoute } from '@react-navigation/native';

import { CastingWrapper } from '@src/features/players/components/common/casting-wrapper';
import { PlayerLoading } from '@src/features/players/components/common/player-loading';
import { useGetLiveEventPlaybackUrl } from '@src/features/players/api/use-get-live-event-playback-url';
import { LiveEventPlayerAll } from '@src/features/players/components/event-player/live/live-event-player-all';

export const LiveEventScreen = () => {
  const { params } = useRoute();
  const { theme } = useTheme();
  const styles = createStyles({ theme });

  const { serviceId, organizationId, initialMetadata, eventId } = params;

  const { data, isLoading } = useGetLiveEventPlaybackUrl({
    organizationId,
    serviceId,
  });

  useFocusEffect(
    useCallback(() => {
      Orientation.lockToLandscape();

      return () => {
        Orientation.unlockAllOrientations(); // Not just lockToPortrait
        Orientation.lockToPortrait();
      };
    }, []),
  );

  const videoUrl =
    data?.channel?.urls?.[0]?.url || data?.channel?.urls?.[0]?.fallbackUrl;

  console.log('videoUrl', videoUrl);

  if (isLoading || !videoUrl) {
    return <PlayerLoading />;
  }

  const castMetaData = {
    ...initialMetadata,
    description: stripHtml(initialMetadata?.description ?? '').result,
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['bottom', 'top']} style={styles.container}>
        <CastingWrapper
          videoUrl={videoUrl}
          metadata={castMetaData}
          isLive={true}
        >
          <LiveEventPlayerAll
            metadata={castMetaData}
            videoUrl={videoUrl}
            eventId={eventId}
            suiteChannelId={serviceId}
            organizationId={organizationId}
          />
        </CastingWrapper>
      </SafeAreaView>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.black,
    },
  });
