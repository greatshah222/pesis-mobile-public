import axios from 'axios';

import { AppConfig } from '@src/config';
import { useQuery } from '@tanstack/react-query';
import { createSha256Token } from '@src/utils/utils';
import { ALL_QUERY_KEY } from '@src/constants/action';
import { ORGANIZATION_CONFIG } from '@src/organization-config';

export const useGetOrganization = () => {
  const query = useQuery({
    queryKey: [ALL_QUERY_KEY.GET_ORGANIZATION],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL_CDN}/organization`;

      const params = {
        action: 'getOrganization',
        version: '04',

        includeSubOrganizations: true,
        token: createSha256Token(ORGANIZATION_CONFIG.key),
        organizationId: ORGANIZATION_CONFIG.organizationId,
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
            logoUrl: el?.logoUrl || el?.externalLogoUrl || '',
          })),
        },
      };

      return updatedRes;
    },
  });

  return query;
};
