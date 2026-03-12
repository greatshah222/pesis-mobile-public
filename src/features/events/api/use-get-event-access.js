import axios from 'axios';

import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';

import { AppConfig } from '@src/config';
import { ALL_QUERY_KEY } from '@src/constants/action';
import { checkEventUserAccess } from '@src/features/events/utils';

export const useGetEventAccess = ({ organizationId, eventId }) => {
  const { user } = useSelector(state => state.auth);

  const query = useQuery({
    queryKey: [
      ALL_QUERY_KEY.GET_EVENT_ACCESS,
      {
        organizationId: organizationId * 1,
        eventId: eventId * 1,
        userId: user?.user_id * 1,
        email: user?.user_email,
        userToken: user?.user_token,
      },
    ],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/events/access`;

      const params = {
        action: 'eventAccess',
        organizationId,
        eventId,
        userId: user?.user_id,
        emailAddress: user?.user_email,
        userToken: user?.user_token,
        _: Date.now(),
      };

      const response = await axios.get(url, { params });

      return response;
    },
    select: res => {
      return checkEventUserAccess(res);
    },
  });

  return query;
};
