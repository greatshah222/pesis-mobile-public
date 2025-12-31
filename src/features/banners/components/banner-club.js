import FastImage from 'react-native-fast-image';

import React, { useState } from 'react';
import { useTheme } from '@rneui/themed';
import { Dimensions, StatusBar, StyleSheet, Text, View } from 'react-native';
import { material, systemWeights } from 'react-native-typography';

import { IMAGES } from '@src/assets/images';
import { globalTextStyles } from '@src/utils/global-text-styles';

const { width: sWidth } = Dimensions.get('screen');

export const BannerClub = ({ bannerImage, name }) => {
  const { theme } = useTheme();

  const [imageError, setImageError] = useState(false);

  const styles = createStyles({ theme });

  return (
    <>
      <View style={styles.container}>
        <StatusBar translucent backgroundColor={'transparent'} />

        <View style={[styles.headerImage]}>
          <FastImage
            source={{
              uri: imageError ? IMAGES.CLUB_BANNER : bannerImage,
            }}
            defaultSource={IMAGES.CLUB_BANNER}
            resizeMode="cover"
            style={styles.image}
            onError={() => setImageError(true)} // Triggers fallback on error
          />
        </View>
        <View style={styles.headerView}>
          <Text style={styles.title} numberOfLines={1}>
            {name}
          </Text>
        </View>
      </View>
    </>
  );
};

const ImageHeight = 280;

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    headerImage: {
      width: '100%',
      height: ImageHeight,
      justifyContent: 'center',
      alignItems: 'center',
    },

    title: {
      ...material.title,
      ...systemWeights.bold,
      color: theme.colors.foreground,
      textAlign: 'center',
      ...globalTextStyles,
    },
    headerView: {
      width: '100%',
      justifyContent: 'center',
      height: 50,
      backgroundColor: theme.colors.grey,
      borderBottomLeftRadius: theme.spacing.lg,
      borderBottomRightRadius: theme.spacing.lg,
    },

    image: {
      width: sWidth,
      flex: 1,
      aspectRatio: 16 / 9,
    },
  });
