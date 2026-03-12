import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { Login } from '@src/components/Login/Login';
import { loginUser } from '@src/store/redux/features/auth/authSlice';
import { setDeviceId } from '@src/store/redux/features/device/deviceSlice';

export const LoginScreen = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const error = useSelector(state => state.auth.error);
  const loading = useSelector(state => state.auth.loading);

  const [form, setForm] = useState({
    // EMAIL: "great.shah222@gmail.com",
    // PASSWORD: "bishal",

    EMAIL: '',
    PASSWORD: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    return () => setErrors({});
  }, []);

  const onChange = ({ name, value }) => {
    setForm(prev => ({ ...prev, [name]: value }));

    setErrors(prev => {
      const newErrors = { ...prev };
      const textValue = typeof value === 'string' ? value.trim() : value;

      if (!textValue) {
        newErrors[name] = t('loginScreen.requiredField');
      } else if (
        name === 'EMAIL' &&
        textValue.length > 0 &&
        !textValue.includes('@')
      ) {
        newErrors[name] = t('loginScreen.enterValidEmail');
      } else if (name === 'PASSWORD' && textValue.length < 6) {
        newErrors[name] = t('loginScreen.enterMoreCharacter');
      } else {
        delete newErrors[name]; // ✅ remove error when valid
      }

      return newErrors;
    });
  };

  const onSubmit = async () => {
    const emailValue = form.EMAIL?.trim?.() || '';
    const passwordValue = form.PASSWORD?.trim?.() || '';

    if (!emailValue || !passwordValue) {
      setErrors({
        EMAIL: !emailValue ? t('loginScreen.enterEmail') : '',
        PASSWORD: !passwordValue ? t('loginScreen.enterPassword') : '',
      });

      return;
    }

    if (
      Object.values(form).every(val => val.trim()) &&
      Object.values(errors).every(val => !val)
    ) {
      try {
        const response = await dispatch(
          loginUser({ EMAIL: emailValue, PASSWORD: passwordValue }),
        ).unwrap();

        if (response?.code === 200) {
          dispatch(setDeviceId(response?.data?.app?.uuid));
        }
      } catch (err) {
        // optional: handle specific error here
      }
    }
  };

  return (
    <Login
      form={form}
      errors={errors}
      onChange={onChange}
      onSubmit={onSubmit}
      error={error}
      loading={loading}
    />
  );
};
