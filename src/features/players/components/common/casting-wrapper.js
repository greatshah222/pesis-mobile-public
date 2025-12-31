import Orientation from 'react-native-orientation-locker';

import { Platform } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useAutoCast } from '@src/hooks/use-auto-cast';

import { DEFAULT_CHROMECAST_IMAGE } from '@src/assets/images';
import { Casting } from '@src/features/players/components/common/casting';
import { CastingError } from '@src/features/players/components/common/casting-error';
import { PlayerLoading } from '@src/features/players/components/common/player-loading';

export const CastingWrapper = ({ videoUrl, metadata, isLive, children }) => {
  const [ready, setReady] = useState(false);

  const { isCasting, isLoading, isErrored } = useAutoCast({
    // contentType: "application/x-mpegURL", // HLS

    videoUrl,
    contentType: 'video/mp4',
    isLive,

    title: metadata?.title,
    subtitle: metadata?.description,
    imageUrl: metadata?.imageUri
      ? metadata?.imageUri
      : DEFAULT_CHROMECAST_IMAGE,
  });

  useEffect(() => {
    if (Platform.OS === 'ios') {
      setTimeout(() => {
        setReady(true);

        Orientation.lockToLandscapeLeft();
      }, 1000); // Give orientation a chance to apply
    }
  }, []);

  console.log('ready', ready);

  if (!ready && Platform.OS === 'ios') return null;

  if (isLoading) {
    return <PlayerLoading />;
  }
  if (isCasting) {
    return <Casting metadata={metadata} />;
  }
  if (isErrored) {
    return <CastingError />;
  }

  return children;
};
