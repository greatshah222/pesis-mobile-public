import { useState } from 'react';
import { useTheme } from '@rneui/themed';
import { TouchableOpacity, View } from 'react-native';

import FastImage from 'react-native-fast-image';

import { IMAGES } from '@src/assets/images';
import { ImageSizes } from '@src/utils/ImageUtils';

export const AssetPoster = ({
  url,

  rounded,
  resizeMode,
  size,
  type,

  aspectRatio,
  onPress,
}) => {
  const { theme } = useTheme();
  const [imageError, setImageError] = useState(false);

  let imageSize = ImageSizes?.[type]?.[size] || {};

  const computedStyle = {
    width: '100%',
    height: aspectRatio ? imageSize?.width / aspectRatio : imageSize?.height,
  };

  return (
    <View className="flex-1">
      <TouchableOpacity
        onPress={onPress}
        underlayColor="transparent"
        style={computedStyle}
      >
        <FastImage
          style={{
            width: computedStyle.width,
            height: computedStyle.height,

            borderRadius: rounded ? theme.spacing.sm : 0,
          }}
          source={
            imageError
              ? IMAGES.DEFAULT_ASSET_IMAGE
              : { uri: url, priority: FastImage.priority.normal }
          }
          resizeMode={FastImage.resizeMode?.[resizeMode]}
          defaultSource={IMAGES.DEFAULT_ASSET_IMAGE}
          onError={() => setImageError(true)} // Triggers fallback on error
        />
      </TouchableOpacity>
    </View>
  );
};
