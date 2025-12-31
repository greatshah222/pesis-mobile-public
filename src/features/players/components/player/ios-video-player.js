import { useTheme } from '@rneui/themed';
import { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';

import Video from 'react-native-video';
import Orientation from 'react-native-orientation-locker';

import { VideoError } from '@src/features/players/components/common/video-error';

export const IosVideoPlayer = ({
  url,
  metadata,
  videoRef,
  videoCurrentTime,
  setIsPaused,
  onPlay,
  onPause,
  onSeek,
  onLoad,
  onLoadStart,
  onEnd,
}) => {
  const { theme } = useTheme();
  const styles = createStyles({ theme });

  const [isError, setIsError] = useState(false);

  useEffect(() => {
    return () => {
      setIsError(false);
    };
  }, []);

  if (isError) {
    return <VideoError />;
  }

  const onError = () => {
    setIsError(true);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.videoWrapper]}>
        <Video
          allowsExternalPlayback // IOS ONLY
          automaticallyWaitsToMinimizeStalling // IOS ONLY
          enterPictureInPictureOnLeave
          fullscreen
          fullscreenAutorotate // IOS ONLY
          fullscreenOrientation="landscape" // IOS ONLY
          ignoreSilentSwitch={'ignore'} //  Play audio even if the silent switch is set // IOS ONLY
          playInBackground
          renderLoader={() => (
            <View style={styles.loaderContainer}>
              <ActivityIndicator
                size={'large'}
                color={theme.colors.foreground}
                animating
              />
            </View>
          )}
          source={{
            uri: url,
            minLoadRetryCount: 5,
            metadata,
          }}
          showNotificationControls
          ref={videoRef}
          onError={onError}
          style={styles.video}
          resizeMode="contain" // dont change this unless you know what u are doing
          controls
          playWhenInactive
          onProgress={data => {
            videoCurrentTime.current = data.currentTime * 1000;
          }}
          onFullscreenPlayerDidDismiss={() => {
            Orientation.lockToLandscapeLeft();
          }}
          onPlaybackStateChanged={value => {
            const { isPlaying, isSeeking } = value ?? {};

            if (isPlaying) {
              setIsPaused(false);
              onPlay();
            } else {
              setIsPaused(true);

              onPause();
            }

            if (isSeeking) {
              onSeek();
            }
          }}
          onLoad={onLoad}
          onLoadStart={onLoadStart}
          onEnd={onEnd}
        />
      </View>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.black,
    },
    videoWrapper: {
      flex: 1,
    },
    video: {
      flex: 1,
    },
    loaderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
