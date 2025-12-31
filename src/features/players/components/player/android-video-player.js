import { Icon, useTheme } from '@rneui/themed';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { CastButton } from 'react-native-google-cast';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import VideoPlayer from 'react-native-video-controls';
import Orientation from 'react-native-orientation-locker';

import { VideoError } from '@src/features/players/components/common/video-error';

// CUSTOM CHANGES WHICH NEEDS TO NODE IN REACT-NATIVE-VIDEO-CONTROLS NODE MODULES PACKAGES
/* 

PATH->node_modules/react-native-video-controls/VideoPlayer.js

UNCOMMNENT this.renderLoader()  // line 1224

NEED TO ADD MANUAL SEEKING 

ADD  this.props?.onSeek(); UNDER FIRST LINE OF _onSeek 









*/

export const AndroidVideoPlayer = ({
  url,
  metadata,
  isLive,
  videoRef,
  videoCurrentTime,

  setIsPaused,
  isPaused,

  onPlay,
  onPause,
  onSeek,
  onLoad,
  onLoadStart,
  onEnd,
}) => {
  const { theme } = useTheme();
  const styles = createStyles({ theme });

  const navigation = useNavigation();

  const [isError, setIsError] = useState(false);
  const [buffering, setBuffering] = useState(false); // Add buffering state
  const [showSeekForwardControls, setShowSeekForwardControls] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const handleSkipBackward = () => {
    if (videoRef.current) {
      const newTime = videoCurrentTime.current / 1000 - 15; // ACCEPTS IN SECONDS NOT MS

      videoRef?.current?.player.ref.seek(newTime < 0 ? 0 : newTime);
    }
  };

  const handleSkipForward = () => {
    if (videoRef.current) {
      console.log('videoRef', videoRef);
      const newTime = videoCurrentTime.current / 1000 + 15; //  ACCEPTS IN SECONDS NOT MS
      videoRef?.current?.player?.ref?.seek(newTime);
    }
  };

  useEffect(() => {
    return () => {
      setIsError(false);
    };
  }, []);

  if (isError) {
    return <VideoError />;
  }

  const onError = () => {
    // navigation.goBack();
    setIsError(true);
  };

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View style={styles.container}>
        <StatusBar hidden />
        <VideoPlayer
          enterPictureInPictureOnLeave
          fullscreen={false}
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
          style={styles.backgroundVideo}
          resizeMode="contain" // dont change this unless you know what u are doing
          controls={false}
          playWhenInactive
          onProgress={data => {
            videoCurrentTime.current = data.currentTime * 1000;
          }}
          onPlaybackStateChanged={value => {
            const { isPlaying, isSeeking } = value ?? {};

            if (!isSeeking) {
              if (isPlaying) {
                setIsPaused(false);
                onPlay();
              } else {
                setIsPaused(true);

                onPause();
              }
            }

            if (isSeeking) {
              onSeek();
            }
          }}
          onLoad={onLoad}
          onLoadStart={onLoadStart}
          onEnd={onEnd}
          onSeek={onSeek}
          onBuffer={({ isBuffering }) => {
            setBuffering(isBuffering);
          }}
          seekColor={theme.colors.white} // FROM HERE  BELOW ARE REACT NATIVE VIDEO CONTROLS NOW
          muted={false}
          tapAnywhereToPause
          onBack={() => {
            Orientation.lockToPortrait();
            navigation.goBack();
          }}
          controlTimeout={3000} // Hide controls after X amount of time in milliseconds
          onShowControls={() => setShowSeekForwardControls(true)}
          onHideControls={() => setShowSeekForwardControls(false)}
          paused={isPaused}
          disableFullscreen
        />
        {showSeekForwardControls && !isLive && (
          <>
            <TouchableOpacity
              onPress={handleSkipForward}
              style={styles.videoForwardIndicator}
            >
              <Icon
                name="fast-forward-15"
                type="material-community"
                color={theme.colors.white}
                size={28}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.videoBackwardIndicator}
              onPress={handleSkipBackward}
            >
              <Icon
                name="rewind-15"
                type="material-community"
                color={theme.colors.white}
                size={28}
              />
            </TouchableOpacity>
          </>
        )}
        {buffering && (
          <View style={styles.bufferingIndicator}>
            <ActivityIndicator size="large" color={theme.colors.white} />
          </View>
        )}

        {showSeekForwardControls && (
          <CastButton
            style={{
              position: 'absolute',
              top: '60%',
              right: 0,
              width: 24,
              height: 24,
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    backgroundVideo: {},

    activityIndicator: {
      position: 'absolute',

      top: '50%',
      left: '50%',
      transform: [{ translateX: -20 }, { translateY: -20 }],
    },

    container: { flex: 1, backgroundColor: theme.colors.black },

    videoForwardIndicator: {
      position: 'absolute',
      top: '50%',
      right: '20%',
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: theme.spacing.md,
      borderRadius: theme.spacing.md,
      transform: [{ translateX: -20 }, { translateY: -20 }],
    },

    videoBackwardIndicator: {
      position: 'absolute',
      top: '50%',
      right: '70%',
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: theme.spacing.md,
      borderRadius: theme.spacing.md,
      transform: [{ translateX: -20 }, { translateY: -20 }],
    },

    loaderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    bufferingIndicator: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: [{ translateX: -20 }, { translateY: -20 }],
      zIndex: 10,
    },
  });
