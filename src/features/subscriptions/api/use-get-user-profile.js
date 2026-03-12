import axios from 'axios';
import { useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';

import { AppConfig } from '@src/config';
import { ALL_QUERY_KEY } from '@src/constants/action';
import { ORGANIZATION_CONFIG } from '@src/organization-config';

export const useGetUserProfile = () => {
  const organizationId = ORGANIZATION_CONFIG.organizationId * 1;

  const { user } = useSelector(state => state.auth);

  const query = useQuery({
    queryKey: [ALL_QUERY_KEY.GET_USER_PROFILE],

    staleTime: 1000 * 60 * 60, // 1 hour,
    refetchInterval: 1000 * 60 * 60,
    refetchIntervalInBackground: true,

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/user`;

      const params = {
        action: 'getUserProfile',
        organizationId,
        userToken: user.user_token,
      };

      const response = await axios.get(url, { params });

      return response?.data;
    },
    enabled: !!user?.user_token,
  });

  return query;
};
