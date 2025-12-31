import {useEffect, useRef, useState} from "react";
import GoogleCast, {
  useCastState,
  useCastSession,
  useRemoteMediaClient,
  CastState,
} from "react-native-google-cast";

export function useAutoCast({
  videoUrl,
  contentType,
  title,
  subtitle,
  imageUrl,
  duration = 0,
  startTime = 0,
  isLive,
}) {
  const castState = useCastState();
  const castSession = useCastSession();
  const remoteClient = useRemoteMediaClient();

  //   const [isCasting, setIsCasting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isErrored, setIsErrored] = useState(false);

  const hasCastStarted = useRef(false);

  const isCasting = !!castSession;

  // Start casting media once connected
  useEffect(() => {
    if (
      castState === CastState.CONNECTED &&
      remoteClient &&
      !hasCastStarted.current
    ) {
      setIsLoading(true);
      remoteClient
        .loadMedia({
          mediaInfo: {
            contentUrl: videoUrl,
            contentType,
            streamType: isLive ? "LIVE" : "BUFFERED", // 👈 tell Chromecast it’s live

            metadata: {
              title,
              subtitle,
              images: imageUrl ? [{url: imageUrl}] : [],
              type: "movie",
            },
            streamDuration: duration || undefined,
          },
          startTime,
          autoplay: true,
        })
        .then(() => {
          hasCastStarted.current = true;

          setIsLoading(false);
        })
        .catch(err => {
          console.warn("Cast failed to load media:", err);
          setIsErrored(true);
          setIsLoading(false);
        });
    }
  }, [
    castState,
    remoteClient,
    videoUrl,
    contentType,
    title,
    subtitle,
    imageUrl,
    duration,
    startTime,
    isLive,
  ]);

  // Reset on unmount
  useEffect(() => {
    return () => {
      hasCastStarted.current = false;
      setIsLoading(false);
      setIsErrored(false);
    };
  }, []);

  return {
    isCasting,
    isLoading,
    isErrored,
  };
}
