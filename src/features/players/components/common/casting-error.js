import GoogleCast from 'react-native-google-cast';

import {
  Animated,
  Easing,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useTranslation } from 'react-i18next';
import React, { useEffect, useRef } from 'react';
import { Button, Icon, useTheme } from '@rneui/themed';
import { material, systemWeights } from 'react-native-typography';

import { globalTextStyles } from '@src/utils/global-text-styles';

export const CastingError = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const styles = createStyles({ theme });

  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: 8,
          duration: 80,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: -8,
          duration: 80,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 6,
          duration: 80,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: -6,
          duration: 80,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 80,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [shakeAnim]);

  const retryCasting = () => {
    GoogleCast.showCastDialog(); // Let user pick device again
  };

  return (
    <>
      <StatusBar hidden />
      <View style={styles.container}>
        <Animated.View style={{ transform: [{ translateX: shakeAnim }] }}>
          <Icon
            name="alert-circle"
            type="feather"
            size={72}
            color={theme.colors.error}
          />
        </Animated.View>

        <Text style={styles.title}>{t('cast.castErrorTitle')}</Text>
        <Text style={styles.description}>{t('cast.castErrorDescription')}</Text>

        <Button
          title={t('cast.retry')}
          titleStyle={{
            ...globalTextStyles,
          }}
          color="primary"
          radius="sm"
          onPress={retryCasting}
          style={{
            marginVertical: theme.spacing.md,
          }}
        />
      </View>
    </>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    title: {
      ...material.subheading,
      ...systemWeights.bold,
      color: theme.colors.white,
      textAlign: 'center',
      ...globalTextStyles,
    },
    description: {
      ...material.caption,
      color: theme.colors.white,
      textAlign: 'center',
      ...globalTextStyles,
    },
    container: {
      gap: theme.spacing.md,
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
    },
  });
