import Toast from 'react-native-toast-message';

import { useTranslation } from 'react-i18next';
import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import { LOGIN } from '@src/constants/routeNames';
import { SignUp } from '@src/features/auth/components/signup';
import { useRegisterUser } from '@src/features/auth/components/api/use-register-user';
import { ORGANIZATION_CONFIG } from '@src/organization-config';

export const SignupScreen = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const [form, setForm] = useState({
    FIRSTNAME: '',
    LASTNAME: '',
    EMAIL: '',
    PASSWORD: '',
    CONFIRM_PASSWORD: '',
    ACCEPTED: false,
  });

  const [errors, setErrors] = useState({});
  const { mutate, isPending } = useRegisterUser();

  useEffect(() => {
    return () => setErrors({});
  }, []);

  const onChange = ({ name, value }) => {
    setForm(prev => ({ ...prev, [name]: value }));

    setErrors(prev => {
      const newErrors = { ...prev };
      const textValue = typeof value === 'string' ? value.trim() : value;

      if (!textValue && name !== 'ACCEPTED') {
        newErrors[name] = t('signup.requiredField');
      } else if (
        name === 'EMAIL' &&
        textValue.length > 0 &&
        !textValue.includes('@')
      ) {
        newErrors[name] = t('loginScreen.enterValidEmail');
      } else if (name === 'CONFIRM_PASSWORD' && value !== form.PASSWORD) {
        newErrors[name] = t('signup.passwordMismatch');
      } else {
        delete newErrors[name];
      }

      return newErrors;
    });
  };

  const onSubmit = () => {
    const requiredFields = [
      'FIRSTNAME',
      'LASTNAME',
      'EMAIL',
      'PASSWORD',
      'CONFIRM_PASSWORD',
    ];

    const newErrors = {};

    requiredFields.forEach(field => {
      const fieldValue = form[field];
      if (
        typeof fieldValue !== 'string' ||
        fieldValue.trim().length === 0
      ) {
        newErrors[field] = t('signup.requiredField');
      }
    });

    if (
      form.PASSWORD &&
      form.CONFIRM_PASSWORD &&
      form.PASSWORD !== form.CONFIRM_PASSWORD
    ) {
      newErrors.CONFIRM_PASSWORD = t('signup.passwordMismatch');
    }

    if (!form.ACCEPTED) {
      newErrors.ACCEPTED = t('signup.mustAcceptTerms');
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    mutate(
      {
        organizationId: ORGANIZATION_CONFIG.organizationId,
        emailAddress: form.EMAIL,
        userPassword: form.PASSWORD,
        firstName: form.FIRSTNAME,
        lastName: form.LASTNAME,
      },
      {
        onSuccess: () => {
          Toast.show({
            type: 'error',
            text1: t('signupScreen.userCreated'),
            position: 'top',
            topOffset: 100,
          });
          navigation.navigate(LOGIN);
        },
        onError: error => {
          console.log('error', error);

          Toast.show({
            type: 'error',
            text1: t(error),
            position: 'top',
            topOffset: 100,
          });
        },
      },
    );
  };

  return (
    <SignUp
      form={form}
      errors={errors}
      onChange={onChange}
      onSubmit={onSubmit}
      loading={isPending}
    />
  );
};
