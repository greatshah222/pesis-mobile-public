import axios from 'axios';

import { AppConfig } from '@src/config';
import { useQuery } from '@tanstack/react-query';
import { createHS256Jwt } from '@src/utils/jwt';
import { ALL_QUERY_KEY } from '@src/constants/action';

export const useGetOrganizationById = ({ organizationId }) => {
  const query = useQuery({
    queryKey: [ALL_QUERY_KEY.GET_ORGANIZATION_BY_ID, organizationId],
    enabled: !!organizationId,

    queryFn: async () => {
      const url = `${AppConfig.BASE_URL}/organization`;

      const token = createHS256Jwt({
        payload: { organizationId: Number(organizationId) },
        secret: AppConfig.ORGANIZATION_V2_HS256_SECRET,
      });

      const params = {
        action: 'getOrganizationV2',
        organizationId,
      };

      const response = await axios.get(url, {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response?.data?.organization;
    },
  });

  return query;
};
