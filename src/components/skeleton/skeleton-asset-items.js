import React from "react";
import {View, FlatList, StyleSheet} from "react-native";
import {Skeleton} from "@rneui/themed";

import {ImageSizes} from "@src/utils/ImageUtils";
import {ASSET_IMAGE_TYPE, IMAGE_SIZE} from "@src/constants/action";

const ItemSeparatorComponentLocal = () => <View style={{width: 16}} />;

const SkeletonItem = ({type, size, aspectRatio}) => {
  let imageSize = ImageSizes?.[type]?.[size] || {};
  const computedHeight = aspectRatio
    ? imageSize.width / aspectRatio
    : imageSize.height;

  return (
    <View style={styles.skeletonItem}>
      <Skeleton
        width={imageSize.width}
        height={computedHeight}
        style={styles.imageSkeleton}
      />
      <Skeleton
        width={imageSize.width * 0.8}
        height={16}
        style={styles.textSkeleton}
      />
    </View>
  );
};

export function SkeletonAssetItems({
  horizontal = true,
  itemCount = 5,
  type = ASSET_IMAGE_TYPE.ASSET_COVER,
  size = IMAGE_SIZE.LARGE,
  aspectRatio = 3 / 4,
}) {
  return (
    <View style={styles.mainContainer}>
      <Skeleton width={150} height={24} style={styles.categoryTitleSkeleton} />
      <FlatList
        horizontal={horizontal}
        showsHorizontalScrollIndicator={false}
        data={Array.from({length: itemCount})}
        renderItem={() => (
          <SkeletonItem type={type} size={size} aspectRatio={aspectRatio} />
        )}
        keyExtractor={(_, index) => `skeleton-${index}`}
        ItemSeparatorComponent={ItemSeparatorComponentLocal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    marginVertical: 16,
  },
  skeletonItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  imageSkeleton: {
    borderRadius: 8,
  },
  textSkeleton: {
    marginTop: 8,
    borderRadius: 4,
  },
  categoryTitleSkeleton: {
    marginBottom: 12,
    borderRadius: 4,
  },
});
