import React from "react";
import {View} from "react-native";
import {useNavigation} from "@react-navigation/native";

import {VIDEO} from "@src/constants/routeNames";
import {getAssetThumbnailUrl} from "@src/utils/ImageUtils";
import {useGetAssets} from "@src/features/vod/api/use-get-assets";
import {AssetItems} from "@src/features/vod/components/asset-items";
import {ASSET_IMAGE_TYPE, IMAGE_SIZE} from "@src/constants/action";
import {SkeletonAssetItems} from "@src/components/skeleton/skeleton-asset-items";

export const AssetsByCategoryId = ({
  organizationId,
  secret,
  groupItemId,
  category,
  aspectRatio = 16 / 9,
  size = IMAGE_SIZE.LARGE,
  type = ASSET_IMAGE_TYPE.ASSET_THUMBNAIL,
  showViewAll,
}) => {
  const navigation = useNavigation();

  const {isLoading, data} = useGetAssets({
    organizationId,
    secret,
    groupItemId,
  });

  if (isLoading) {
    return (
      <View className="app-container">
        <SkeletonAssetItems aspectRatio={aspectRatio} size={size} type={type} />
      </View>
    );
  }

  const onPress = asset => {
    const metadata = {
      title: asset?.name || asset?.title,
      description: asset?.description,
      imageUri: getAssetThumbnailUrl(asset),
    };

    navigation.navigate(VIDEO, {
      organizationId,
      assetId: asset?.id,
      secret,
      initialMetadata: metadata,
    });
  };

  return (
    <AssetItems
      category={category}
      onPress={onPress}
      showViewAll={showViewAll}
      horizontal={true}
      assets={data?.assets}
      onViewAllPress={() => {}}
      type={type}
      size={size}
      aspectRatio={aspectRatio}
    />
  );
};
