import React from 'react';
import LottieView from 'lottie-react-native';

import { StyleSheet } from 'react-native';

import { IMAGES } from '@src/assets/images';
import { SPLASH_SCREEN_CONFIG } from '@src/organization-config';

export const SplashScreen = () => {
  const styles = createStyles();

  // convert gif to video to json
  //stackoverflow.com/questions/62275088/how-can-i-convert-a-gif-to-lottie-json

  // also remember animation may not work in IOS simulator try with real device
  return (
    <LottieView
      source={{ uri: IMAGES.SPLASH_SCREEN }}
      style={styles.container}
      autoPlay
      loop
      onError={error => console.log(error, 'error')}
    />
  );
};

const createStyles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: SPLASH_SCREEN_CONFIG.backgroundColor,
    },
  });
