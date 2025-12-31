import axios from 'axios';

import { AppConfig } from '@src/config';
import { useQuery } from '@tanstack/react-query';

export const useGetOrganization = () => {
  const query = useQuery({
    queryKey: ['get-organization'],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/organization`;

      const params = {
        action: 'getOrganization',
        version: '04',

        includeSubOrganizations: true,
        token: AppConfig.organization.key,
        organizationId: AppConfig.organization.organizationId,
      };

      const response = await axios.get(url, { params });

      return response?.data;
    },

    select: res => {
      const updatedRes = {
        ...res,
        organization: {
          ...res?.organization,
          subOrganizations: res?.organization?.subOrganizations?.map(el => ({
            ...el,
            name: (el?.displayName || el?.name).toUpperCase(),
          })),
        },
      };

      return updatedRes;
    },
  });

  return query;
};
