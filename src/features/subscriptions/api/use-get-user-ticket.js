import axios from "axios";
import {useQuery} from "@tanstack/react-query";

import {AppConfig} from "@src/config";
import {ALL_QUERY_KEY} from "@src/constants/action";
import {useCurrentLanguage} from "@src/hooks/use-current-language";

export const useGetUserTicket = ({organizationId, token}) => {
  const {languageId} = useCurrentLanguage();

  const query = useQuery({
    queryKey: [ALL_QUERY_KEY.GET_USER_TICKET],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/user`;

      const params = {
        action: "getUserTickets",

        organizationId,
        userToken: token,
        languageId,
      };

      const response = await axios.get(url, {params});

      return response?.data;
    },
  });

  return query;
};
