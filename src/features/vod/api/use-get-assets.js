import axios from "axios";

import {useSelector} from "react-redux";
import {useQuery} from "@tanstack/react-query";

import {AppConfig} from "@src/config";
import {ALL_QUERY_KEY} from "@src/constants/action";
import {createAssetIdToken} from "@src/utils/utils";
import {useCurrentLanguage} from "@src/hooks/use-current-language";

export const useGetAssets = ({
  organizationId,
  secret,
  groupItemId,
  limit = 20,
}) => {
  const {languageId} = useCurrentLanguage();

  const {user} = useSelector(state => state.auth);

  const query = useQuery({
    queryKey: [
      ALL_QUERY_KEY.GET_ASSETS,
      {
        organizationId: organizationId * 1,
        secret,
        languageId,
        groupItemId: groupItemId * 1,
        limit: limit * 1,
      },
    ],

    queryFn: async () => {
      const token = createAssetIdToken(
        organizationId,
        groupItemId,
        null,
        secret,
      );

      let url = `${AppConfig.BASE_URL}/publishing/getAssets`;

      const params = {
        organizationId,
        languageId,
        groupItemId,
        token,
        showHidden: false,
        limit,
        version: "06",
        series: false,

        ...(user?.user_id ? {userId: user?.user_id} : {userId: 0}),
        ...(user?.user_token ? {userToken: user.user_token} : {userToken: ""}),
        _: Date.now(),
      };

      const response = await axios.get(url, {params});
      console.log("response", response);

      return response?.data;
    },
  });

  return query;
};
