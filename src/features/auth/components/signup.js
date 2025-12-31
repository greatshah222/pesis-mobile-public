import { useTranslation } from 'react-i18next';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input, Button, Icon, useTheme } from '@rneui/themed';
import { material, systemWeights } from 'react-native-typography';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import {
  Pressable,
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
} from 'react-native';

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
            <Text style={styles.subTitle}>{t('signup.createAccount')}</Text>

            {/* First Name */}
            <Input
              label={t('signup.firstName')}
              placeholder={t('signup.enterFirstName')}
              onChangeText={value => onChange({ name: 'FIRSTNAME', value })}
              value={form.FIRSTNAME}
              errorMessage={errors.FIRSTNAME}
              disabled={loading}
              errorStyle={{ color: theme.colors.error }}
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

            {/* Last Name */}
            <Input
              label={t('signup.lastName')}
              placeholder={t('signup.enterLastName')}
              onChangeText={value => onChange({ name: 'LASTNAME', value })}
              value={form.LASTNAME}
              errorMessage={errors.LASTNAME}
              disabled={loading}
              errorStyle={{ color: theme.colors.error }}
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

            {/* Email */}
            <Input
              label={t('signup.email')}
              placeholder={t('loginScreen.enterEmail')}
              onChangeText={value => onChange({ name: 'EMAIL', value })}
              value={form.EMAIL}
              errorMessage={errors.EMAIL}
              keyboardType="email-address"
              disabled={loading}
              errorStyle={{ color: theme.colors.error }}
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

            {/* Password */}
            <Input
              secureTextEntry={!showPassword}
              label={t('login.password')}
              placeholder={t('login.enterPassword')}
              onChangeText={value => onChange({ name: 'PASSWORD', value })}
              value={form.PASSWORD}
              errorMessage={errors.PASSWORD}
              disabled={loading}
              errorStyle={{ color: theme.colors.error }}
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
              rightIcon={
                <Pressable onPress={() => setShowPassword(prev => !prev)}>
                  <Icon
                    name={!showPassword ? 'eye-off' : 'eye'}
                    type="feather"
                    size={20}
                    color={theme.colors.foreground}
                  />
                </Pressable>
              }
            />

            {/* Confirm Password */}
            <Input
              secureTextEntry={!showConfirm}
              label={t('signup.confirmPassword')}
              placeholder={t('signup.enterConfirmPassword')}
              onChangeText={value =>
                onChange({ name: 'CONFIRM_PASSWORD', value })
              }
              value={form.CONFIRM_PASSWORD}
              errorMessage={errors.CONFIRM_PASSWORD}
              disabled={loading}
              errorStyle={{ color: theme.colors.error }}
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
              rightIcon={
                <Pressable onPress={() => setShowConfirm(prev => !prev)}>
                  <Icon
                    name={!showConfirm ? 'eye-off' : 'eye'}
                    type="feather"
                    size={20}
                    color={theme.colors.foreground}
                  />
                </Pressable>
              }
            />

            {/* Terms */}
            <Pressable
              onPress={() =>
                onChange({ name: 'ACCEPTED', value: !form.ACCEPTED })
              }
              style={styles.checkboxContainer}
            >
              <Icon
                name={form.ACCEPTED ? 'check-square' : 'square'}
                type="feather"
                size={22}
                color={theme.colors.foreground}
              />

              <View>
                <Text style={styles.termsTextTitle}>
                  {t('signup.iAccept')}{' '}
                </Text>
                <Text style={styles.termsTextMessage}>
                  {t('signup.iAccept')}{' '}
                </Text>
              </View>
            </Pressable>

            {errors.ACCEPTED && (
              <Text
                style={{
                  ...globalTextStyles,
                  ...material.caption,
                  color: theme.colors.error,
                }}
              >
                {errors.ACCEPTED}
              </Text>
            )}

            {/* Submit */}
            <Button
              radius="sm"
              size="lg"
              onPress={onSubmit}
              loading={loading}
              disabled={loading}
              titleStyle={globalTextStyles}
              containerStyle={{
                marginTop: theme.spacing.md,
              }}
            >
              {t('signup.createAccount')}
            </Button>
            <View style={styles.linksContainer}>
              <Text style={styles.linkTextTitle}>
                {t('signup.alreadyHaveAccount')}
              </Text>
              <Pressable onPress={() => navigation.navigate(LOGIN)}>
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
      height: 80,
      alignSelf: 'center',
      resizeMode: 'contain',
    },
    form: {
      gap: theme.spacing.sm,
      padding: theme.spacing.sm,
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
      gap: theme.spacing.md,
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

    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
    },
    termsTextTitle: {
      ...material.subheading,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
    termsTextMessage: {
      ...material.caption,
      ...systemWeights.light,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
    termsLink: {
      textDecorationLine: 'underline',
    },
  });
