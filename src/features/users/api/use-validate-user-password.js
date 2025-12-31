import axios from 'axios';
import { useSelector } from 'react-redux';
import { useMutation } from '@tanstack/react-query';

import { AppConfig } from '@src/config';
import { ACTIONS } from '@src/constants/action';

export const useValidateUserPassword = () => {
  const { user } = useSelector(state => state.auth);

  return useMutation({
    mutationFn: async ({ password }) => {
      let role = ACTIONS.USER;

      let url = `${AppConfig.BASE_URL_MY}/login?action=authenticate`;

      return await axios.get(url, {
        params: {
          eMail: user?.user_email,
          password,
          role,
          organizationId: user?.user_organization_id,
          _: Date.now(),
        },
      });
    },
  });
};
