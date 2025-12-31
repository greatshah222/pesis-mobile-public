import {useQuery} from "@tanstack/react-query";

import {AppConfig} from "@src/config";

import axios from "axios";

export const useGetUserProfile = ({organizationId, token}) => {
  const query = useQuery({
    queryKey: ["get-user-profile"],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/user`;

      const params = {
        action: "getUserProfile",
        organizationId,
        userToken: token,
      };

      const response = await axios.get(url, {params});

      return response?.data;
    },
  });

  return query;
};
