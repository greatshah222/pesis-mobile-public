import React, { useCallback } from 'react';
import { useTheme, useThemeMode } from '@rneui/themed';
import { stripHtml } from 'string-strip-html';
import { Platform, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationBar } from '@zoontek/react-native-navigation-bar';
import { useFocusEffect, useRoute } from '@react-navigation/native';

import { CastingWrapper } from '@src/features/players/components/common/casting-wrapper';
import { PlayerLoading } from '@src/features/players/components/common/player-loading';
import { useGetAssetPlaybackUrl } from '@src/features/players/api/use-get-asset-playback-url';
import { VodVodPlayerAll } from '@src/features/players/components/vod-player/vod-vod-player-all';
import {
  lockToPlayerOrientation,
  lockToPortraitOrientation,
} from '@src/utils/screen-orientation';

export const VideoScreen = () => {
  const { params } = useRoute();
  const { theme } = useTheme();
  const { mode } = useThemeMode();

  const styles = createStyles({ theme });
  const systemBarStyle = mode === 'dark' ? 'light-content' : 'dark-content';

  const { asset, assetId, organizationId, secret, initialMetadata } = params;

  const { data: videoData, isLoading } = useGetAssetPlaybackUrl({
    assetId,
    organizationId,
    secret,
  });

  useFocusEffect(
    React.useCallback(() => {
      StatusBar.setHidden(true, 'fade');

      if (Platform.OS !== 'android') {
        return () => {
          StatusBar.setHidden(false, 'fade');
          StatusBar.setBarStyle(systemBarStyle);
        };
      }

      const entry = NavigationBar.pushStackEntry({
        hidden: true,
        barStyle: systemBarStyle,
      });

      return () => {
        NavigationBar.popStackEntry(entry);
        NavigationBar.setHidden(false);
        NavigationBar.setBarStyle(systemBarStyle);
        StatusBar.setHidden(false, 'fade');
        StatusBar.setBarStyle(systemBarStyle);
      };
    }, [systemBarStyle]),
  );

  const videoUrl = videoData?.urls?.[0]?.url;

  useFocusEffect(
    useCallback(() => {
      lockToPlayerOrientation();

      return () => {
        lockToPortraitOrientation();
      };
    }, []),
  );
  if (isLoading || !videoUrl) {
    return <PlayerLoading />;
  }

  let finalMetadata;

  if (initialMetadata) {
    finalMetadata = initialMetadata;
  } else {
    finalMetadata = {
      title: asset?.name || asset?.title,
      description: asset?.description,

      imageUri: videoData?.thumbnail,
    };
  }

  const castMetaData = {
    ...finalMetadata,
    description: stripHtml(finalMetadata?.description ?? '').result,
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['bottom', 'top']} style={styles.container}>
        <CastingWrapper videoUrl={videoUrl} metadata={castMetaData}>
          <VodVodPlayerAll
            metadata={castMetaData}
            videoUrl={videoUrl}
            assetId={assetId}
            organizationId={organizationId}
            createdBy={videoData?.createdBy}
            groupsInfo={videoData?.groupsInfo}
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
