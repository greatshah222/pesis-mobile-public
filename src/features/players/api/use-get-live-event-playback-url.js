import axios from 'axios';
import DeviceInfo from 'react-native-device-info';

import { useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';

import { AppConfig } from '@src/config';
import { ALL_QUERY_KEY } from '@src/constants/action';

let deviceRequestMetaPromise = null;

const getDeviceRequestMeta = () => {
  if (!deviceRequestMetaPromise) {
    deviceRequestMetaPromise = Promise.all([
      DeviceInfo.getUserAgent(),
      DeviceInfo.getIpAddress(),
    ]).then(([userAgent, userIPAddress]) => ({ userAgent, userIPAddress }));
  }

  return deviceRequestMetaPromise;
};

export const useGetLiveEventPlaybackUrl = ({ organizationId, serviceId }) => {
  const { user } = useSelector(state => state.auth);

  const query = useQuery({
    queryKey: [
      ALL_QUERY_KEY.GET_LIVE_EVENT_PLAYBACK_URL,
      {
        organizationId: organizationId * 1,
        serviceId: serviceId * 1,
      },
    ],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/channels`;

      const { userAgent, userIPAddress } = await getDeviceRequestMeta();

      const params = {
        organizationId,
        lcId: serviceId,
        // DONE PASS EVENT ID IN THIS CALL

        ...(user?.user_id ? { userId: user?.user_id } : {}),
        action: 'getChannel',
        version: '04',
      };

      const headers = {
        'X-Forwarded-For': userIPAddress
          ? userIPAddress?.split(',')?.[0]?.trim()
          : null,
        userToken: user?.user_token,
        'user-agent': userAgent,
      };

      const response = await axios.get(url, { params, headers });

      return response?.data;
    },
  });

  return query;
};
