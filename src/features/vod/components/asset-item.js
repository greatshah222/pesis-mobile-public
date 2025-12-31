import React from 'react';
import { useTheme } from '@rneui/themed';
import { StyleSheet, View } from 'react-native';

import { getImageUrl } from '@src/utils/ImageUtils';
import { AssetPoster } from '@src/components/Poster/AssetPoster';
import { AssetTitle } from '@src/features/vod/components/asset-title';

export const AssetItem = ({
  onPress,
  type,
  size,
  item,
  resizeMode,
  aspectRatio,
  imageSize,
}) => {
  const { theme } = useTheme();
  const styles = createStyles({ theme });

  return (
    <View style={[styles.item, { width: imageSize?.width }]}>
      <View style={styles.imageContainer}>
        <AssetPoster
          rounded
          type={type}
          size={size}
          url={getImageUrl({
            asset: item,
            type,
          })}
          resizeMode={resizeMode}
          aspectRatio={aspectRatio}
          onPress={() => onPress(item)}
        />
      </View>

      <AssetTitle item={item} />
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    item: {
      marginBottom: theme.spacing.lg,
      flex: 1,

      borderRadius: theme.spacing.sm,
      overflow: 'hidden',
    },

    imageContainer: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
  });
