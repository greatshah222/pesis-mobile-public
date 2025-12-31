import Orientation from "react-native-orientation-locker";

import {useCallback} from "react";
import {useTheme} from "@rneui/themed";
import {stripHtml} from "string-strip-html";
import {StyleSheet, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {useFocusEffect, useRoute} from "@react-navigation/native";

import {CastingWrapper} from "@src/features/players/components/common/casting-wrapper";
import {PlayerLoading} from "@src/features/players/components/common/player-loading";
import {useGetAssetPlaybackUrl} from "@src/features/players/api/use-get-asset-playback-url";
import {VodVodPlayerAll} from "@src/features/players/components/vod-player/vod-vod-player-all";

export const VideoScreen = () => {
  const {params} = useRoute();
  const {theme} = useTheme();
  const styles = createStyles({theme});

  const {asset, assetId, organizationId, secret, initialMetadata} = params;

  const {data: videoData, isLoading} = useGetAssetPlaybackUrl({
    assetId,
    organizationId,
    secret,
  });

  const videoUrl = videoData?.urls?.[0]?.url;

  useFocusEffect(
    useCallback(() => {
      Orientation.lockToLandscape();

      return () => {
        Orientation.unlockAllOrientations(); // Not just lockToPortrait
        Orientation.lockToPortrait();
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
    description: stripHtml(finalMetadata?.description ?? "").result,
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["bottom", "top"]} style={styles.container}>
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

const createStyles = ({theme}) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.black,
    },
  });
