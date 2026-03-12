import axios from 'axios';

import { useQuery } from '@tanstack/react-query';

import { AppConfig } from '@src/config';
import { ALL_QUERY_KEY } from '@src/constants/action';

export const useGetLeagues = ({ organizationId }) => {
  //   https://my.icareus.com/api/games?action=getLeagues&organizationId=69528568

  const query = useQuery({
    queryKey: [
      ALL_QUERY_KEY.GET_LEAGUES,
      {
        organizationId: organizationId * 1,
      },
    ],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL_CDN}/games`;

      const params = {
        action: 'getLeagues',
        organizationId,

        _: Date.now(),
      };

      const response = await axios.get(url, { params });
      console.log('response', response);

      return response?.data;
    },

    select: res => {
      const currentLeague = res?.leagues?.[0];

      const subLeagues = currentLeague?.subLeagues?.map(el => {
        return {
          ...el,
          organizationIdsList: el?.organizationIds?.join(','),
        };
      });

      const allOrganizationLists = [];

      subLeagues?.forEach(el => {
        allOrganizationLists.push(...el?.organizationIds);
      });
      const allOrganizationIdsLists = allOrganizationLists?.join(',');

      return {
        subLeagues,
        allOrganizationIdsLists,
      };
    },
  });

  return query;
};
