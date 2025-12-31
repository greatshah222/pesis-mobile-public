import {IosVideoPlayer} from "@src/features/players/components/player/ios-video-player";

export const VideoScreenIOS = props => {
  const {videoDuration} = props;

  const onLoad = val => {
    videoDuration.current = val?.duration * 1000; // in MS since value is given in second by react native video
  };

  return <IosVideoPlayer onLoad={onLoad} {...props} />;
};
