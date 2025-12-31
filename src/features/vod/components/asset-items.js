import React from "react";

import {useTheme} from "@rneui/themed";
import {FlatList, StyleSheet, View} from "react-native";

import {CategoryTitle} from "@src/components/category-title";

import {ImageSizes} from "@src/utils/ImageUtils";
import {AssetItem} from "@src/features/vod/components/asset-item";
import {ASSET_IMAGE_TYPE, IMAGE_SIZE} from "@src/constants/action/index";

const ItemSeparatorComponentLocal = () => {
  const {theme} = useTheme();

  return <View style={{width: theme.spacing.md}} />;
};

export function AssetItems({
  category,
  onPress,
  showViewAll,
  horizontal,
  assets,
  onViewAllPress,

  ItemSeparatorComponent,
  customContainerStyles,
  resizeMode = "cover",

  type = ASSET_IMAGE_TYPE.ASSET_COVER,
  size = IMAGE_SIZE.LARGE,
  aspectRatio = 3 / 4,
}) {
  const {theme} = useTheme();

  const styles = createStyles({theme});

  const imageSize = ImageSizes?.[type]?.[size];

  return (
    assets?.length > 0 && (
      <View style={styles.mainContainer}>
        <View
          style={[styles.container, customContainerStyles]}
          className="app-container">
          <CategoryTitle
            title={category?.title || category?.name}
            onViewAllPress={onViewAllPress}
            showViewAll={showViewAll}
          />

          <FlatList
            horizontal={horizontal}
            showsHorizontalScrollIndicator={false}
            data={assets}
            renderItem={({item}) => (
              <AssetItem
                onPress={onPress}
                type={type}
                size={size}
                item={item}
                resizeMode={resizeMode}
                aspectRatio={aspectRatio}
                imageSize={imageSize}
              />
            )}
            keyExtractor={item => `${item.id}`}
            removeClippedSubviews
            ItemSeparatorComponent={
              ItemSeparatorComponent || ItemSeparatorComponentLocal
            }
          />
        </View>
      </View>
    )
  );
}

const createStyles = ({theme}) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: theme.colors.background,

      marginTop: theme.spacing.md,
    },
    container: {
      flex: 1,
    },
  });
