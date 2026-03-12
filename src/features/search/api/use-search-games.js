import axios from 'axios';
import { useMutation } from '@tanstack/react-query';

import { AppConfig } from '@src/config';
import { EVENT_TYPE } from '@src/constants/action';
import { roundToLatestMinute } from '@src/features/events/utils/round-to-latest-minute';
import { ORGANIZATION_CONFIG } from '@src/organization-config';

export const useSearchGames = () =>
  useMutation({
    mutationFn: async ({
      keyword,
      order = 'desc',
      type = EVENT_TYPE.all,
      signal,
    }) => {
      const url = `${AppConfig.BASE_URL}/games`;
      const params = {
        organizationId: ORGANIZATION_CONFIG.organizationId,
        keyword,
        limit: 50,
        skip: 0,
        order,
        action: 'search',
      };
      const currentTime = roundToLatestMinute();

      if (type === EVENT_TYPE.live) {
        params.ongoing = true;
      } else if (type === EVENT_TYPE.past) {
        params.to = currentTime;
      } else if (type === EVENT_TYPE.upcoming) {
        params.from = currentTime;
      }

      const response = await axios.get(url, { params, signal });

      return response?.data;
    },
  });
