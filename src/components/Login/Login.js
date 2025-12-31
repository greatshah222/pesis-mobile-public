import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import { useTheme, Input, Button, Icon } from '@rneui/themed';
import { material, systemWeights } from 'react-native-typography';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import Toast from 'react-native-toast-message';

import { AppConfig } from '@src/config';
import { IMAGES } from '@src/assets/images';
import { openLink } from '@src/utils/linkUtils';
import { SIGN_UP } from '@src/constants/routeNames';
import { useNavigation } from '@react-navigation/native';
import { globalTextStyles } from '@src/utils/global-text-styles';

import {
  selectIsLoggedIn,
  clearAuthState,
} from '@src/store/redux/features/auth/authSlice';

export const Login = ({ form, errors, onChange, onSubmit, error, loading }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [showPassword, setShowPassword] = useState(false);

  const styles = createStyles(theme);
  const isLoggedIn = useSelector(selectIsLoggedIn);

  useEffect(() => {
    if (error && !loading) {
      Toast.show({
        type: 'error',
        text1: t(error),
        position: 'top',
        topOffset: 100,
      });

      dispatch(clearAuthState());
    }
  }, [error, loading, dispatch, t]);

  console.log('AppConfig', AppConfig);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <KeyboardAwareScrollView extraHeight={150} enableOnAndroid>
        <ScrollView
          contentContainerStyle={{ padding: theme.spacing.md }}
          bounces={false}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
        >
          <Image source={IMAGES.ORGANIZATION_LOGO} style={styles.logo} />

          <View style={styles.form}>
            <Text style={styles.subTitle}>{t('login.login')}</Text>

            <Input
              label={t('login.username')}
              placeholder={t('login.enterUsername')}
              onChangeText={value => onChange({ name: 'EMAIL', value })}
              value={form.EMAIL}
              disabled={loading}
              errorMessage={errors.EMAIL || error?.email?.[0]}
              errorStyle={{ color: theme.colors.error }}
              keyboardType="email-address"
              style={{
                color: theme.colors.white,
              }}
              labelStyle={{
                ...globalTextStyles,
                color: theme.colors.white,
              }}
              inputStyle={{
                ...globalTextStyles,
                color: theme.colors.white,
              }}
              autoCapitalize="none" // 👈 optional: disables automatic capitalization
            />

            <Input
              secureTextEntry={!showPassword}
              label={t('login.password')}
              placeholder={t('login.enterPassword')}
              onChangeText={value => onChange({ name: 'PASSWORD', value })}
              value={form.PASSWORD}
              disabled={loading}
              errorMessage={errors.PASSWORD || error?.password?.[0]}
              errorStyle={{ color: theme.colors.error }}
              labelStyle={{
                ...globalTextStyles,
                color: theme.colors.white,
              }}
              inputStyle={{
                ...globalTextStyles,
                color: theme.colors.white,
              }}
              rightIcon={
                <Pressable
                  className="h-full w-[50px] justify-center items-center"
                  onPress={() => setShowPassword(prev => !prev)}
                >
                  <Icon
                    name={!showPassword ? 'eye-off' : 'eye'}
                    type="feather"
                    size={22}
                    color={theme.colors.foreground}
                    style={{
                      marginLeft: 'auto',
                    }}
                  />
                </Pressable>
              }
              style={{
                color: theme.colors.foreground,
              }}
              autoCapitalize="none" // 👈 optional: disables automatic capitalization
            />

            <Button
              radius="sm"
              size="lg"
              onPress={onSubmit}
              loading={loading || isLoggedIn}
              disabled={loading || isLoggedIn}
              titleStyle={{
                ...globalTextStyles,
              }}
            >
              {t('login.login')}
            </Button>

            <View style={styles.linksContainer}>
              <Text style={styles.linkTextTitle}>
                {t('loginScreen.newUser')}
              </Text>
              <Pressable onPress={() => navigation.navigate(SIGN_UP)}>
                <Text style={styles.linkText}>{t('shared.clickHere')}</Text>
              </Pressable>
            </View>

            <View style={styles.linksContainer}>
              <Text style={styles.linkTextTitle}>{t('shared.needHelp')}</Text>
              <Pressable onPress={() => openLink(AppConfig.SETTINGS.FAQ)}>
                <Text style={styles.linkText}>{t('shared.clickHere')}</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const createStyles = theme =>
  StyleSheet.create({
    logo: {
      height: 100,
      alignSelf: 'center',
      marginTop: 50,
      resizeMode: 'contain',
    },
    form: {
      padding: theme.spacing.sm,
      gap: theme.spacing.sm,
    },

    subTitle: {
      textAlign: 'center',
      paddingVertical: theme.spacing.lg,
      ...material.title,

      color: theme.colors.foreground,
      ...globalTextStyles,
    },
    linksContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: theme.spacing.lg,
      gap: 30,
    },
    linkText: {
      color: theme.colors.foreground,
      textDecorationLine: 'underline',
      ...systemWeights.semibold,
    },
    linkTextTitle: {
      color: theme.colors.foreground,
      ...systemWeights.semibold,
    },
  });
