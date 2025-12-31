import { Button, Icon, useTheme } from '@rneui/themed';
import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Animated,
  Easing,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import GoogleCast, { useCastSession } from 'react-native-google-cast';
import { material, systemWeights } from 'react-native-typography';

import { globalTextStyles } from '@src/utils/global-text-styles';

export const Casting = ({ metadata }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const styles = createStyles({ theme });
  const castSession = useCastSession();

  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [scaleAnim]);

  const stopCasting = () => {
    if (castSession) {
      GoogleCast.getSessionManager().endCurrentSession(true);
    }
  };

  return (
    <>
      <StatusBar hidden />
      <View style={styles.container}>
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Icon
            name="cast"
            type="feather"
            size={72}
            color={theme.colors.white}
          />
        </Animated.View>
        <Text style={[styles.title]}>{t('cast.casting')}</Text>

        <Text style={[styles.description]}>{metadata?.title}</Text>

        <Button
          title={t('cast.stopCasting')}
          color={'error'}
          radius={'lg'}
          titleStyle={{
            ...globalTextStyles,
          }}
          size="md"
          style={{
            marginVertical: theme.spacing.md,
          }}
          onPress={stopCasting}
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
