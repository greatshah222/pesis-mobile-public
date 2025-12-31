import axios from 'axios';
import { useMutation } from '@tanstack/react-query';

import { AppConfig } from '@src/config';
import { ACTIONS } from '@src/constants/action';

export const useRegisterUser = () => {
  return useMutation({
    mutationFn: async ({
      organizationId,
      emailAddress,
      userPassword,
      firstName,
      lastName,
      role = ACTIONS.USER,
      extraData,
      token,
    }) => {
      try {
        const url = `${AppConfig.BASE_URL_MY}/register`;
        const params = {
          action: 'addSubscriber',
          organizationId,
          emailAddress,
          userPassword,
          role,
          firstName,
          lastName,
          extraData,
          ...(token ? { token } : {}),
          timestamp: Date.now(),
        };

        const res = await axios.get(url, { params });
        console.log('res', res);

        if (
          res?.data &&
          (res?.data?.status === 'success' || res?.data?.status === 'ok')
        ) {
          return res?.data;
        } else {
          // Throw error with specific message from backend
          const errorMessage =
            res?.data?.message || res?.data?.error || 'Registration failed';
          throw new Error(errorMessage);
        }
      } catch (error) {
        // Handle axios errors
        if (error?.response) {
          // Server responded with error status
          const errorMessage =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            `Server error: ${error?.response?.status}`;
          throw new Error(errorMessage);
        } else if (error.request) {
          // Request was made but no response received
          throw new Error('Network error - please check your connection');
        } else {
          // Something else happened
          throw new Error(error?.message || 'Registration failed');
        }
      }
    },
  });
};
