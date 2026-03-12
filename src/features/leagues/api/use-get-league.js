import axios from 'axios';

import { useQuery } from '@tanstack/react-query';

import { AppConfig } from '@src/config';
import { ALL_QUERY_KEY } from '@src/constants/action';
import { ORGANIZATION_CONFIG } from '@src/organization-config';

export const useGetLeague = ({
  leagueId,
  organizationId = ORGANIZATION_CONFIG.organizationId,
}) => {
  const query = useQuery({
    enabled: !!leagueId,
    queryKey: [
      ALL_QUERY_KEY.GET_LEAGUE,
      {
        leagueId: Number(leagueId),
        organizationId: Number(organizationId),
      },
    ],

    queryFn: async () => {
      const url = `${AppConfig.BASE_URL_CDN}/games`;

      const params = {
        action: 'getLeagues',
        organizationId,
        _: Date.now(),
      };

      const response = await axios.get(url, { params });

      return response?.data;
    },

    select: res => {
      const allLeagues = [
        ...(res?.leagues ?? []),
        ...(res?.leagues?.flatMap(league => league?.subLeagues ?? []) ?? []),
      ];

      const currentLeague =
        allLeagues.find(el => Number(el?.leagueId) === Number(leagueId)) ||
        null;

      const organizationIds = currentLeague
        ? currentLeague?.subLeagues?.length
          ? currentLeague?.subLeagues?.flatMap(sl => sl?.organizationIds ?? [])
          : currentLeague?.organizationIds ?? []
        : [];

      const uniqueOrganizationIds = [...new Set(organizationIds)];

      return {
        ...currentLeague,
        bannerGroupItemId:
          Number(currentLeague?.bannerGroupItemId) || undefined,
        allOrganizationIds: uniqueOrganizationIds,
        allOrganizationIdsString: uniqueOrganizationIds.join(','),
      };
    },
  });

  return query;
};
