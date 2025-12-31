import React from "react";

import {useNavigation} from "@react-navigation/native";

import {getAssetThumbnailUrl, ImageSizes} from "@src/utils/ImageUtils";
import {VIDEO} from "@src/constants/routeNames";
import {useGetAsset} from "@src/features/vod/api/use-get-asset";
import {AssetItem} from "@src/features/vod/components/asset-item";
import {ASSET_IMAGE_TYPE, IMAGE_SIZE} from "@src/constants/action";

export const EventRecordingItem = ({organizationId, assetId, secret}) => {
  const navigation = useNavigation();
  const {data, isLoading} = useGetAsset({
    organizationId,
    assetId,
    secret,
  });

  if (isLoading) return null;

  const type = ASSET_IMAGE_TYPE.ASSET_THUMBNAIL;
  const size = IMAGE_SIZE.MEDIUM;

  const imageSize = ImageSizes?.[type]?.[size];

  const metadata = {
    title: data?.name || data?.title,
    description: data?.description,
    imageUri: getAssetThumbnailUrl(data),
  };

  const onPress = () => {
    navigation.navigate(VIDEO, {
      organizationId,
      assetId,
      secret,
      initialMetadata: metadata,
    });
  };

  return (
    <AssetItem
      item={data}
      imageSize={imageSize}
      type={type}
      size={size}
      resizeMode={"contain"}
      aspectRatio={16 / 9}
      onPress={onPress}
    />
  );
};
