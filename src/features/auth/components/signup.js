import { useTranslation } from 'react-i18next';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input, Button, Icon, useTheme } from '@rneui/themed';
import { material, systemWeights } from 'react-native-typography';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Pressable, StyleSheet, Text, View, Image } from 'react-native';

import { IMAGES } from '@src/assets/images';
import { LOGIN } from '@src/constants/routeNames';
import { globalTextStyles } from '@src/utils/global-text-styles';

export const SignUp = ({ form, errors, onChange, onSubmit, loading }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const styles = createStyles(theme);
  const navigation = useNavigation();
  const spacing = theme.spacing;
  const placeholderColor = `${theme.colors.foreground}66`;
  const controlRadius = spacing.lg - spacing.xs;
  const touchTargetInset = spacing.md;

  const getError = name =>
    Object.prototype.hasOwnProperty.call(errors, name)
      ? errors[name] || t('signup.requiredField')
      : '';

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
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
              <Text style={styles.subTitle}>{t('signup.createAccount')}</Text>
            </View>

            <View style={styles.formSection}>
              <Input
                label={t('signup.firstName')}
                placeholder={t('signup.enterFirstName')}
                onChangeText={value => onChange({ name: 'FIRSTNAME', value })}
                value={form.FIRSTNAME}
                renderErrorMessage={false}
                disabled={loading}
                labelStyle={styles.inputLabel}
                inputStyle={styles.inputText}
                inputContainerStyle={styles.inputContainer}
                containerStyle={styles.inputWrapper}
                placeholderTextColor={placeholderColor}
                autoCapitalize="words"
                leftIcon={
                  <Icon
                    name="user"
                    type="feather"
                    size={18}
                    color={`${theme.colors.foreground}99`}
                  />
                }
              />
              {getError('FIRSTNAME') ? (
                <Text style={styles.fieldError}>{getError('FIRSTNAME')}</Text>
              ) : null}

              <Input
                label={t('signup.lastName')}
                placeholder={t('signup.enterLastName')}
                onChangeText={value => onChange({ name: 'LASTNAME', value })}
                value={form.LASTNAME}
                renderErrorMessage={false}
                disabled={loading}
                labelStyle={styles.inputLabel}
                inputStyle={styles.inputText}
                inputContainerStyle={styles.inputContainer}
                containerStyle={styles.inputWrapper}
                placeholderTextColor={placeholderColor}
                autoCapitalize="words"
                leftIcon={
                  <Icon
                    name="user"
                    type="feather"
                    size={18}
                    color={`${theme.colors.foreground}99`}
                  />
                }
              />
              {getError('LASTNAME') ? (
                <Text style={styles.fieldError}>{getError('LASTNAME')}</Text>
              ) : null}

              <Input
                label={t('signup.email')}
                placeholder={t('login.enterUsername')}
                onChangeText={value => onChange({ name: 'EMAIL', value })}
                value={form.EMAIL}
                renderErrorMessage={false}
                keyboardType="email-address"
                autoCorrect={false}
                disabled={loading}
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
                renderErrorMessage={false}
                disabled={loading}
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

              <Input
                secureTextEntry={!showConfirm}
                label={t('signup.confirmPassword')}
                placeholder={t('signup.enterConfirmPassword')}
                onChangeText={value =>
                  onChange({ name: 'CONFIRM_PASSWORD', value })
                }
                value={form.CONFIRM_PASSWORD}
                renderErrorMessage={false}
                disabled={loading}
                labelStyle={styles.inputLabel}
                inputStyle={styles.inputText}
                inputContainerStyle={styles.inputContainer}
                containerStyle={styles.inputWrapper}
                placeholderTextColor={placeholderColor}
                autoCapitalize="none"
                leftIcon={
                  <Icon
                    name="shield"
                    type="feather"
                    size={18}
                    color={`${theme.colors.foreground}99`}
                  />
                }
                rightIcon={
                  <Pressable onPress={() => setShowConfirm(prev => !prev)}>
                    <Icon
                      name={!showConfirm ? 'eye-off' : 'eye'}
                      type="feather"
                      size={20}
                      color={`${theme.colors.foreground}99`}
                    />
                  </Pressable>
                }
              />
              {getError('CONFIRM_PASSWORD') ? (
                <Text style={styles.fieldError}>
                  {getError('CONFIRM_PASSWORD')}
                </Text>
              ) : null}

              <Pressable
                onPress={() =>
                  onChange({ name: 'ACCEPTED', value: !form.ACCEPTED })
                }
                style={styles.checkboxContainer}
              >
                <Icon
                  name={form.ACCEPTED ? 'check-square' : 'square'}
                  type="feather"
                  size={20}
                  color={theme.colors.foreground}
                />
                <Text style={styles.termsTextTitle}>{t('signup.iAccept')}</Text>
              </Pressable>

              {errors.ACCEPTED ? (
                <Text style={styles.termsError}>{errors.ACCEPTED}</Text>
              ) : null}

              <Button
                radius={controlRadius}
                size="lg"
                onPress={onSubmit}
                loading={loading}
                disabled={loading}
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
                {t('signup.createAccount')}
              </Button>
            </View>
          </View>

          <View style={styles.bottomLinks}>
            <View style={styles.linksContainer}>
              <Text style={styles.linkTextTitle}>
                {t('signup.alreadyHaveAccount')}
              </Text>
              <Pressable
                onPress={() => navigation.navigate(LOGIN)}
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
      marginBottom: spacing.lg + spacing.sm + spacing.xs,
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
      marginBottom: spacing.sm,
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
    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      marginTop: spacing.xs,
      marginBottom: spacing.sm,
      paddingHorizontal: spacing.xs,
    },
    termsTextTitle: {
      ...globalTextStyles,
      ...material.caption,
      ...systemWeights.semibold,
      color: `${theme.colors.foreground}CC`,
    },
    termsError: {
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
