import React from 'react';
import FastImage from 'react-native-fast-image';

import { Pressable, StyleSheet } from 'react-native';

import { openLink } from '@src/utils/linkUtils';

export const BannerItem = ({ resizeMode = 'cover', source, pageUrl }) => {
  const handleOnPress = () => {
    if (!pageUrl) return;

    openLink(pageUrl);
  };

  return (
    <Pressable style={styles.container} onPress={handleOnPress}>
      <FastImage
        resizeMode={resizeMode}
        source={{
          uri: source,
        }}
        onLoad={() => {}}
        onError={() => {}}
        style={[{ aspectRatio: 16 / 9 }]}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
});
