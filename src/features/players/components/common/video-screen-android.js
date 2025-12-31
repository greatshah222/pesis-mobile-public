import React from 'react';

import { AndroidVideoPlayer } from '@src/features/players/components/player/android-video-player';

export const VideoScreenAndroid = props => {
  const { videoDuration } = props;

  const onLoad = val => {
    videoDuration.current = val?.duration * 1000; // in MS since value is given in second by react native video
  };

  return <AndroidVideoPlayer onLoad={onLoad} {...props} />;
};
