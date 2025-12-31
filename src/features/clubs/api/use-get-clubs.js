import { useQuery } from '@tanstack/react-query';

import { AppConfig } from '@src/config';

import axios from 'axios';

export const useGetClubs = ({ organizationId, secret }) => {
  const query = useQuery({
    queryKey: ['get-clubs'],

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
