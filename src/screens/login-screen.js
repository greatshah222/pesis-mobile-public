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

      if (!value) {
        newErrors[name] = t('loginScreen.requiredField');
      } else if (name === 'EMAIL' && value.length < 1) {
        newErrors[name] = t('loginScreen.enterValidEmail');
      } else if (name === 'PASSWORD' && value.length < 1) {
        newErrors[name] = t('loginScreen.enterMoreCharacter');
      } else {
        delete newErrors[name]; // ✅ remove error when valid
      }

      return newErrors;
    });
  };

  const onSubmit = async () => {
    if (!form.EMAIL || !form.PASSWORD) {
      setErrors({
        EMAIL: !form.EMAIL ? t('loginScreen.enterEmail') : null,
        PASSWORD: !form.PASSWORD ? t('loginScreen.enterPassword') : null,
      });

      return;
    }

    if (
      Object.values(form).every(val => val.trim()) &&
      Object.values(errors).every(val => !val)
    ) {
      try {
        const response = await dispatch(
          loginUser({ EMAIL: form.EMAIL, PASSWORD: form.PASSWORD }),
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
