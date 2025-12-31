import React from "react";
import {useTheme} from "@rneui/themed";
import {useSelector} from "react-redux";
import {useCallback, useEffect, useRef, useState} from "react";
import {Platform, StatusBar, StyleSheet, View} from "react-native";

import {AppConfig} from "@src/config";
import {getDeviceId} from "@src/store/redux/features/device/deviceSlice";
import {useVodAnalytics} from "@src/features/analytics/api/use-vod-analytics";
import {VideoScreenIOS} from "@src/features/players/components/common/video-screen-ios";
import {useLiveEventAnalytics} from "@src/features/analytics/api/use-live-event-analytics";
import {VideoScreenAndroid} from "@src/features/players/components/common/video-screen-android";

import {
  ALL_ANALYTICS_EVENT,
  ALL_ANALYTICS_TYPE,
} from "@src/features/analytics/constant";

export const VodEventPlayerAll = ({
  metadata,
  videoUrl,
  assetId,
  eventId,
  organizationId,
  createdBy,
  groupsInfo,
}) => {
  const {theme} = useTheme();
  const styles = createStyles({theme});

  const videoRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false);

  const deviceId = useSelector(getDeviceId);
  const {user} = useSelector(state => state.auth);

  const intervalId = useRef();
  const isPlayBackStarted = useRef();
  const videoCurrentTime = useRef(0);
  const videoDuration = useRef(0);

  const {mutate: mutateVod} = useVodAnalytics();
  const {mutate: mutateLiveEvent} = useLiveEventAnalytics();

  const createAnalytics = useCallback(
    type => {
      mutateLiveEvent({
        json: {
          organizationId,
          assetId,
          deviceId,
          eventId,
          userId: user?.user_id,

          eventName: ALL_ANALYTICS_EVENT?.[type],
        },
      });

      mutateVod({
        json: {
          organizationId,
          deviceId,
          assetId,
          createdBy,
          eventName: ALL_ANALYTICS_EVENT?.[type],

          duration:
            ALL_ANALYTICS_EVENT?.[type] === ALL_ANALYTICS_EVENT.load
              ? -1
              : videoDuration.current, // we have pass -1 in ready event
          currentPosition: Number(videoCurrentTime.current),
          userId: user?.user_id,
          groupsInfo,
        },
      });
    },
    [
      mutateLiveEvent,
      organizationId,
      assetId,
      deviceId,
      eventId,
      user?.user_id,
      mutateVod,
      createdBy,
      groupsInfo,
    ],
  );

  const onLoadStart = async () => {
    // THIS MEANS VIDEO HAS STARTED LOADING

    createAnalytics(ALL_ANALYTICS_TYPE.LOAD);
  };

  // SEND EVERY 1 MINUTE
  useEffect(() => {
    // Function to send analytics if not paused
    const sendAnalytics = () => {
      if (!isPaused) {
        createAnalytics(ALL_ANALYTICS_TYPE.PROGRESS);
      }
    };

    // Initialize the timer to send analytics every nth minute (e.g., every 1 MINUTE)
    intervalId.current = setInterval(
      sendAnalytics,
      AppConfig.VODAnalyticsHeartbeat,
    );

    // Cleanup the timer when the component unmounts
    return () => {
      clearInterval(intervalId.current);
    };
  }, [createAnalytics, isPaused]);

  const onPlay = async () => {
    if (isPlayBackStarted.current) return;

    createAnalytics(ALL_ANALYTICS_TYPE.START);

    isPlayBackStarted.current = true;
  };

  const onPause = useCallback(async () => {
    clearInterval(intervalId?.current);
    createAnalytics(ALL_ANALYTICS_TYPE.STOP);
  }, [createAnalytics]);

  const onSeek = () => {
    createAnalytics(ALL_ANALYTICS_TYPE.SEEK);
  };

  const onEnd = () => {
    createAnalytics(ALL_ANALYTICS_TYPE.STOP); // sending analytics when video ends
  };

  return (
    <>
      <StatusBar hidden />
      {Platform.OS === "ios" ? (
        <View style={styles.container}>
          <VideoScreenIOS
            metadata={metadata}
            url={videoUrl}
            onPlay={onPlay}
            onPause={onPause}
            onSeek={onSeek}
            onLoadStart={onLoadStart}
            onEnd={onEnd}
            videoRef={videoRef}
            videoCurrentTime={videoCurrentTime}
            setIsPaused={setIsPaused}
            isPaused={isPaused}
            videoDuration={videoDuration}
          />
        </View>
      ) : (
        <VideoScreenAndroid
          metadata={metadata}
          url={videoUrl}
          onPlay={onPlay}
          onPause={onPause}
          onSeek={onSeek}
          onLoadStart={onLoadStart}
          onEnd={onEnd}
          videoRef={videoRef}
          videoCurrentTime={videoCurrentTime}
          setIsPaused={setIsPaused}
          isPaused={isPaused}
          videoDuration={videoDuration}
        />
      )}
    </>
  );
};

const createStyles = ({theme}) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.black,
    },
  });
