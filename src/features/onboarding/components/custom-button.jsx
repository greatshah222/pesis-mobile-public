import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useTheme } from '@rneui/themed';
import { useTranslation } from 'react-i18next';
import { material, systemWeights } from 'react-native-typography';

import {
  StyleSheet,
  TouchableWithoutFeedback,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

import { IMAGES } from '@src/assets/images';
import { MAIN } from '@src/constants/routeNames';
import { globalTextStyles } from '@src/utils/global-text-styles';
import { ONBOARDING_COLORS } from '../constant';

export const CustomButton = ({ flatListRef, flatListIndex, dataLength, x }) => {
  const { width: SCREEN_WIDTH } = useWindowDimensions();
  const { theme } = useTheme();
  const { t } = useTranslation();
  const styles = createStyles({ theme });

  const navigation = useNavigation();

  // WIDTH OF BUTTON , TO SHOW GET STARTED TEXT . ONLY SHOWN ON LAST ELEMENT
  const buttonAnimationStyle = useAnimatedStyle(() => {
    return {
      width:
        flatListIndex.value === dataLength - 1
          ? withSpring(140)
          : withSpring(60),
      height: 60,
    };
  });

  // OPACITY OF ARROW , NOT SHOWN ON LAST ELEMENT

  const arrowAnimationStyle = useAnimatedStyle(() => {
    return {
      width: 30,
      height: 30,
      opacity:
        flatListIndex.value === dataLength - 1 ? withTiming(0) : withTiming(1),
      transform: [
        {
          translateX:
            flatListIndex.value === dataLength - 1
              ? withTiming(100)
              : withTiming(0),
        },
      ],
    };
  });

  // GET STARTED TEXT SHOWN OR HIDDEN
  const textAnimationStyle = useAnimatedStyle(() => {
    return {
      opacity:
        flatListIndex.value === dataLength - 1 ? withTiming(1) : withTiming(0),
      transform: [
        {
          translateX:
            flatListIndex.value === dataLength - 1
              ? withTiming(0)
              : withTiming(-100),
        },
      ],
    };
  });
  const animatedColor = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      x.value,
      [0, SCREEN_WIDTH, 2 * SCREEN_WIDTH],
      [
        ONBOARDING_COLORS.SCREEN_1.textColor,
        ONBOARDING_COLORS.SCREEN_2.textColor,
        ONBOARDING_COLORS.SCREEN_3.textColor,
      ],
    );

    return {
      backgroundColor: backgroundColor,
    };
  });

  return (
    <TouchableWithoutFeedback
      onPress={async () => {
        if (flatListIndex.value < dataLength - 1) {
          flatListRef.current?.scrollToIndex({
            index: flatListIndex.value + 1,
          });
        } else {
          await AsyncStorage.setItem('isAppFirstLaunched', 'false');
          navigation.navigate(MAIN);
        }
      }}
    >
      <Animated.View
        style={[styles.container, buttonAnimationStyle, animatedColor]}
      >
        <Animated.Text style={[styles.textButton, textAnimationStyle]}>
          {t('onboardingScreen.getStarted')}
        </Animated.Text>
        <Animated.Image
          source={IMAGES.CUSTOM_ARROW_ICON}
          style={[styles.arrow, arrowAnimationStyle]}
        />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      padding: theme.spacing.md,
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    },
    arrow: {
      position: 'absolute',
    },
    textButton: {
      ...material.title,
      ...systemWeights.bold,
      color: theme.colors.foreground,
      position: 'absolute',
      ...globalTextStyles,
    },
  });
