import React from 'react';
import LottieView from 'lottie-react-native';

import { useTheme } from '@rneui/themed';
import { useTranslation } from 'react-i18next';
import { material, systemWeights } from 'react-native-typography';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { globalTextStyles } from '@src/utils/global-text-styles';

export const OnboardingItem = ({ index, x, item }) => {
  const { theme } = useTheme();
  const styles = createStyles({ theme });
  const { t } = useTranslation();
  const { width: SCREEN_WIDTH } = useWindowDimensions();

  const lottieAnimationStyle = useAnimatedStyle(() => {
    const translateYAnimation = interpolate(
      x.value,
      [
        (index - 1) * SCREEN_WIDTH,
        index * SCREEN_WIDTH,
        (index + 1) * SCREEN_WIDTH,
      ],
      [200, 0, -200],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ translateY: translateYAnimation }],
    };
  });

  const circleAnimation = useAnimatedStyle(() => {
    const scale = interpolate(
      x.value,
      [
        (index - 1) * SCREEN_WIDTH,
        index * SCREEN_WIDTH,
        (index + 1) * SCREEN_WIDTH,
      ],
      [1, 4, 4],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ scale: scale }],
    };
  });

  return (
    <View style={[styles.itemContainer, { width: SCREEN_WIDTH }]}>
      <View style={styles.circleContainer}>
        <Animated.View
          style={[
            {
              width: SCREEN_WIDTH,
              height: SCREEN_WIDTH,
              borderRadius: SCREEN_WIDTH / 2,
              backgroundColor: item.backgroundColor,
            },
            circleAnimation,
          ]}
        />
      </View>
      <Animated.View style={lottieAnimationStyle}>
        <LottieView
          source={item.animation}
          style={{
            width: SCREEN_WIDTH * 0.9,
            height: SCREEN_WIDTH * 0.9,
          }}
          autoPlay
          loop
        />
      </Animated.View>
      <View style={styles.textContainer}>
        <Text style={[styles.itemText, { color: item.textColor }]}>
          {t(item.text)}
        </Text>
        <Text style={[styles.subtitle, { color: item.textColor }]}>
          {t(item.subtitle)}
        </Text>
      </View>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    itemContainer: {
      flex: 1,
      justifyContent: 'space-around',
      alignItems: 'center',
      marginBottom: 120,
    },

    textContainer: {
      marginBottom: theme.spacing.md,
      marginHorizontal: theme.spacing.lg,
      gap: theme.spacing.xl,
    },

    itemText: {
      textAlign: 'center',
      ...material.display1,
      ...systemWeights.bold,
      ...globalTextStyles,
    },
    subtitle: {
      textAlign: 'center',
      ...material.subheading,
      ...globalTextStyles,
    },
    circleContainer: {
      ...StyleSheet.absoluteFillObject,
      alignItems: 'center',
      justifyContent: 'flex-end',
    },
  });
