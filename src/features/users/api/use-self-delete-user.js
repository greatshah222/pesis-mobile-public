import axios from 'axios';
import { useSelector } from 'react-redux';
import { useMutation } from '@tanstack/react-query';

import { AppConfig } from '@src/config';

export const useSelfDeleteUser = () => {
  const { user } = useSelector(state => state.auth);

  return useMutation({
    mutationFn: async () => {
      let url = `${AppConfig.BASE_URL_MY}/user?action=removeSelf`;

      let params = {
        organizationId: user?.user_organization_id,

        userId: user?.user_id,
      };
      let headers = {
        'Content-Type': 'application/json',
        userToken: user?.user_token,
      };

      const res = await axios.get(url, { headers, params });

      return res;
    },
  });
};
