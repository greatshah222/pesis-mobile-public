import { useQuery } from '@tanstack/react-query';

import { AppConfig } from '@src/config';
import { ALL_QUERY_KEY } from '@src/constants/action';

import axios from 'axios';

export const useGetClubs = ({ organizationId, secret }) => {
  const query = useQuery({
    queryKey: [ALL_QUERY_KEY.GET_CLUBS],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/organization`;

      const params = {
        action: 'getOrganization',
        version: '04',
        organizationId,
        includeSubOrganizations: true,
        token: secret,
      };

      const response = await axios.get(url, { params });
      console.log('response', response);

      return response?.data;
    },
  });

  return query;
};
