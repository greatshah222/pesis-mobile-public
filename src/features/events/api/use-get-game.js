import {useQuery} from "@tanstack/react-query";

import {AppConfig} from "@src/config";
import {ALL_QUERY_KEY} from "@src/constants/action";

import axios from "axios";

export const useGetGame = ({organizationId, eventId}) => {
  const query = useQuery({
    queryKey: [
      ALL_QUERY_KEY.GET_GAME,
      {
        organizationId: organizationId * 1,
        eventId: eventId * 1,
      },
    ],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/games`;

      const params = {
        action: "getGame",
        organizationId,
        includeEvent: true,
        eventId,
        _: Date.now(),
      };

      const response = await axios.get(url, {params});

      return response?.data;
    },
  });

  return query;
};
