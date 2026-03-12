import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BottomSheet, Button, Icon, Input, useTheme } from '@rneui/themed';
import { material, systemWeights } from 'react-native-typography';

import Toast from 'react-native-toast-message';

import { globalTextStyles } from '@src/utils/global-text-styles';
import { logout } from '@src/store/redux/features/auth/authSlice';
import { useSelfDeleteUser } from '@src/features/users/api/use-self-delete-user';
import { useValidateUserPassword } from '@src/features/users/api/use-validate-user-password';

export const DeleteUserModal = ({ toggleBottomSheet, isVisible }) => {
  const dispatch = useDispatch();

  const { theme } = useTheme();
  const { t } = useTranslation();

  const styles = createStyles({ theme });

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [invalidPassword, setInvalidPassword] = useState(false);

  const { mutate, isPending } = useSelfDeleteUser();
  const {
    mutate: mutateValidateUserPassword,
    isPending: isPendingValidateUserPassword,
  } = useValidateUserPassword();

  const isLoading = isPending || isPendingValidateUserPassword;

  const onClose = () => {
    setPassword('');
    setInvalidPassword(false);
    toggleBottomSheet();
  };

  const onConfirmDelete = () => {
    setInvalidPassword(false);

    mutateValidateUserPassword(
      {
        password: password,
      },
      {
        onSuccess: res => {
          if (res?.data?.status !== 'ok') {
            return setInvalidPassword(true);
          }

          mutate(
            {},
            {
              onSuccess: () => {
                onClose();
                Toast.show({
                  type: 'success',
                  text1: t('deleteAccount.accountDeletedSuccessfully'),
                  position: 'top',
                  topOffset: 100,
                });
                dispatch(logout());
              },
            },
          );
        },
      },
    );
  };

  return (
    <BottomSheet
      isVisible={isVisible}
      onBackdropPress={onClose}
      backdropStyle={styles.backdrop}
    >
      <View style={styles.containerBottomSheet}>
        <View style={styles.textContainerBottomSheet}>
          <Text style={styles.title}>
            {t('deleteAccount.deleteAccountTitle')}
          </Text>
          <Text style={styles.description}>
            {t('deleteAccount.deleteAccountDescription')}
          </Text>

          <Input
            secureTextEntry={!showPassword}
            label={t('login.password')}
            placeholder={t('login.enterPassword')}
            onChangeText={setPassword}
            value={password}
            disabled={isLoading}
            errorMessage={
              invalidPassword ? t('deleteAccount.invalidPassword') : undefined
            }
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
            onPress={onConfirmDelete}
            loading={isLoading}
            disabled={!password || isLoading}
            color={'error'}
            titleStyle={{
              ...globalTextStyles,
            }}
          >
            {t('shared.confirm')}
          </Button>

          <Button
            radius="sm"
            size="lg"
            title={t('shared.cancel')}
            type="clear"
            onPress={onClose}
            disabled={isLoading}
            titleStyle={{
              ...globalTextStyles,
              color: theme.colors.white,
            }}
          />
        </View>
      </View>
    </BottomSheet>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    backdrop: {
      //  HARDCODE COLOR VALUE HERE

      backgroundColor: theme.colors.black,
      opacity: 0.6,
    },

    containerBottomSheet: {
      backgroundColor: theme.colors.background,
      margin: theme.spacing.md,
      borderTopLeftRadius: theme.spacing.xl + theme.spacing.sm,
      borderTopRightRadius: theme.spacing.xl + theme.spacing.sm,
    },
    textContainerBottomSheet: {
      padding: theme.spacing.lg,
      gap: theme.spacing.md,
    },

    title: {
      ...systemWeights.bold,
      ...material.title,
      color: theme.colors.foreground,
    },

    description: {
      ...material.body2,
      ...systemWeights.light,
      color: theme.colors.foreground,
    },
  });
