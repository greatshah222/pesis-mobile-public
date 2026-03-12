import {useQuery} from "@tanstack/react-query";
import {useSelector} from "react-redux";

import {AppConfig} from "@src/config";
import {ALL_QUERY_KEY} from "@src/constants/action";

import axios from "axios";
import {createToken} from "@src/utils/utils";
import {useCurrentLanguage} from "@src/hooks/use-current-language";

export const useGetBanners = ({organizationId, groupItemId, secret}) => {
  const {languageId} = useCurrentLanguage();
  const {user} = useSelector(state => state.auth);

  const query = useQuery({
    queryKey: [
      ALL_QUERY_KEY.GET_BANNERS,
      {
        organizationId: organizationId * 1,
        groupItemId: groupItemId * 1,
        languageId,
        secret,
      },
    ],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/publishing?action=getBanners&version=05`;

      const token = createToken(organizationId, groupItemId, secret);

      const params = {
        organizationId,
        languageId,
        token,
        groupItemId,
        series: false,
        ...(user?.user_id ? {userId: user?.user_id} : {userId: 0}),
        ...(user?.user_token ? {userToken: user.user_token} : {userToken: ""}),
        _: Date.now(),
      };

      const response = await axios.get(url, {params});

      return response?.data;
    },
  });

  return query;
};
