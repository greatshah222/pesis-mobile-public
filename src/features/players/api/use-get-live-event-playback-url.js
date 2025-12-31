import axios from "axios";

import {useSelector} from "react-redux";
import {useQuery} from "@tanstack/react-query";

import {AppConfig} from "@src/config";

export const useGetLiveEventPlaybackUrl = ({organizationId, serviceId}) => {
  const {user} = useSelector(state => state.auth);

  const query = useQuery({
    queryKey: [
      "get-live-event-playback-url",
      {
        organizationId: organizationId * 1,
        serviceId: serviceId * 1,
      },
    ],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/channels`;

      const params = {
        version: "04",
        action: "getChannel",
        organizationId,
        lcId: serviceId,
        eventId: 0,
        ...(user?.user_id ? {userId: user?.user_id} : {}),
      };

      const response = await axios.get(url, {params});

      return response?.data;
    },
  });

  return query;
};
