import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import { useTheme, Input, Button, Icon } from '@rneui/themed';
import { material, systemWeights } from 'react-native-typography';
import { StyleSheet, Text, View, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import Toast from 'react-native-toast-message';

import { IMAGES } from '@src/assets/images';
import { openLink } from '@src/utils/linkUtils';
import { SIGN_UP } from '@src/constants/routeNames';
import { useNavigation } from '@react-navigation/native';
import { SETTINGS_PAGE } from '@src/organization-config';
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
  const spacing = theme.spacing;
  const placeholderColor = `${theme.colors.foreground}66`;
  const controlRadius = spacing.lg - spacing.xs;
  const touchTargetInset = spacing.md;

  const getError = name => {
    const localError = errors?.[name];
    const serverError = error?.[name.toLowerCase()]?.[0];
    return localError || serverError || '';
  };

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

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAwareScrollView
        extraHeight={150}
        enableOnAndroid
        bounces={false}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.panel}>
          <View>
            <View style={styles.heroContainer}>
              <Image
                source={{ uri: IMAGES.ORGANIZATION_LOGO }}
                style={styles.logo}
              />
              <Text style={styles.subTitle}>{t('login.login')}</Text>
            </View>

            <View style={styles.formSection}>
              <Input
                label={t('login.username')}
                placeholder={t('login.enterUsername')}
                onChangeText={value => onChange({ name: 'EMAIL', value })}
                value={form.EMAIL}
                disabled={loading}
                renderErrorMessage={false}
                keyboardType="email-address"
                autoCorrect={false}
                labelStyle={styles.inputLabel}
                inputStyle={styles.inputText}
                inputContainerStyle={styles.inputContainer}
                containerStyle={styles.inputWrapper}
                placeholderTextColor={placeholderColor}
                autoCapitalize="none"
                leftIcon={
                  <Icon
                    name="mail"
                    type="feather"
                    size={18}
                    color={`${theme.colors.foreground}99`}
                  />
                }
              />
              {getError('EMAIL') ? (
                <Text style={styles.fieldError}>{getError('EMAIL')}</Text>
              ) : null}

              <Input
                secureTextEntry={!showPassword}
                label={t('login.password')}
                placeholder={t('login.enterPassword')}
                onChangeText={value => onChange({ name: 'PASSWORD', value })}
                value={form.PASSWORD}
                disabled={loading}
                renderErrorMessage={false}
                labelStyle={styles.inputLabel}
                inputStyle={styles.inputText}
                inputContainerStyle={styles.inputContainer}
                containerStyle={styles.inputWrapper}
                placeholderTextColor={placeholderColor}
                autoCapitalize="none"
                leftIcon={
                  <Icon
                    name="lock"
                    type="feather"
                    size={18}
                    color={`${theme.colors.foreground}99`}
                  />
                }
                rightIcon={
                  <Pressable onPress={() => setShowPassword(prev => !prev)}>
                    <Icon
                      name={!showPassword ? 'eye-off' : 'eye'}
                      type="feather"
                      size={20}
                      color={`${theme.colors.foreground}99`}
                    />
                  </Pressable>
                }
              />
              {getError('PASSWORD') ? (
                <Text style={styles.fieldError}>{getError('PASSWORD')}</Text>
              ) : null}

              <Button
                radius={controlRadius}
                size="lg"
                onPress={onSubmit}
                loading={loading || isLoggedIn}
                disabled={loading || isLoggedIn}
                titleStyle={styles.buttonTitle}
                containerStyle={styles.submitButtonContainer}
                buttonStyle={styles.submitButton}
                icon={
                  <Icon
                    name="arrow-right"
                    type="feather"
                    size={18}
                    color={theme.colors.white}
                  />
                }
                iconRight
              >
                {t('login.login')}
              </Button>
            </View>
          </View>

          <View style={styles.bottomLinks}>
            <View style={styles.linksContainer}>
              <Text style={styles.linkTextTitle}>
                {t('loginScreen.newUser')}
              </Text>
              <Pressable
                onPress={() => navigation.navigate(SIGN_UP)}
                hitSlop={touchTargetInset}
              >
                <Text style={styles.linkText}>{t('shared.clickHere')}</Text>
              </Pressable>
            </View>

            <View style={styles.linksContainer}>
              <Text style={styles.linkTextTitle}>{t('shared.needHelp')}</Text>
              <Pressable
                onPress={() => openLink(SETTINGS_PAGE.helpLinks.faq)}
                hitSlop={touchTargetInset}
              >
                <Text style={styles.linkText}>{t('shared.clickHere')}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const createStyles = theme => {
  const isDark = theme.mode === 'dark';
  const { spacing } = theme;
  const panelBorderWidth = spacing.xs / 2;
  const contentInset = spacing.lg - spacing.sm;
  const panelHorizontal = spacing.lg + spacing.sm;
  const panelTop = spacing.lg + spacing.md + spacing.sm;
  const panelBottom = spacing.lg + spacing.sm + spacing.xs;
  const logoWidth = spacing.xl * 7 + spacing.md + spacing.sm + spacing.xs;
  const logoHeight = spacing.xl * 2 + spacing.lg + spacing.md;
  const controlRadius = spacing.lg - spacing.xs;
  const inputHeight = spacing.xl + spacing.lg + spacing.md;
  const sectionGap = spacing.lg + spacing.md + spacing.sm;
  const labelBottom = spacing.md + spacing.xs;
  const labelLeft = spacing.sm;
  const rowGap = spacing.md - spacing.xs;

  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      flexGrow: 1,
      paddingHorizontal: contentInset,
      paddingVertical: contentInset,
    },
    panel: {
      flex: 1,
      backgroundColor: theme.colors.background,

      paddingHorizontal: panelHorizontal,
      paddingTop: panelTop,
      paddingBottom: panelBottom,
      justifyContent: 'space-between',
      maxWidth: spacing.xl * 13 + spacing.lg,
      width: '100%',
      alignSelf: 'center',
    },
    heroContainer: {
      alignItems: 'center',
      marginBottom: spacing.lg + spacing.md,
      marginTop: spacing.md,
    },
    logo: {
      width: logoWidth,
      height: logoHeight,
      resizeMode: 'contain',
    },
    subTitle: {
      ...globalTextStyles,
      ...material.title,
      ...systemWeights.semibold,
      marginTop: spacing.lg + spacing.xs,
      color: theme.colors.foreground,
    },
    formSection: {
      marginTop: spacing.sm,
    },
    inputWrapper: {
      paddingHorizontal: 0,
      marginBottom: spacing.md,
    },
    inputLabel: {
      ...globalTextStyles,
      ...material.caption,
      ...systemWeights.semibold,
      color: theme.colors.foreground,
      marginBottom: labelBottom,
      marginLeft: labelLeft,
    },
    inputContainer: {
      borderBottomWidth: 0,
      borderWidth: panelBorderWidth,
      borderColor: theme.colors.foreground,
      borderRadius: controlRadius,
      paddingHorizontal: controlRadius,
      minHeight: inputHeight,
      backgroundColor: `${theme.colors.foreground}11`,
    },
    inputText: {
      ...globalTextStyles,
      ...material.subheading,
      color: theme.colors.foreground,
    },
    fieldError: {
      ...globalTextStyles,
      ...material.caption,
      ...systemWeights.semibold,
      color: theme.colors.error,
      marginTop: spacing.xs,
      marginBottom: spacing.md + spacing.xs,
      paddingHorizontal: spacing.md,
    },
    submitButtonContainer: {
      marginTop: spacing.lg + spacing.sm,
    },
    submitButton: {
      minHeight: inputHeight,
      borderRadius: controlRadius,
      backgroundColor: theme.colors.primary,
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: spacing.md },
      shadowOpacity: isDark ? 0.45 : 0.24,
      shadowRadius: spacing.lg - spacing.sm,
      elevation: spacing.lg - spacing.md - spacing.xs,
    },
    buttonTitle: {
      ...globalTextStyles,
      ...material.subheading,
      ...systemWeights.bold,
      color: theme.colors.white,
      marginRight: spacing.md,
    },
    bottomLinks: {
      gap: spacing.lg - spacing.sm,
      marginBottom: spacing.md,
      marginTop: sectionGap,
    },
    linksContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: rowGap,
    },
    linkTextTitle: {
      ...globalTextStyles,
      ...material.subheading,
      color: theme.colors.foreground,
    },
    linkText: {
      ...globalTextStyles,
      ...material.body1,
      ...systemWeights.semibold,
      color: theme.colors.foreground,
      textDecorationLine: 'underline',
    },
  });
};
