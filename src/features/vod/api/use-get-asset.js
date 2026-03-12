import axios from "axios";
import {useSelector} from "react-redux";
import {useQuery} from "@tanstack/react-query";

import {AppConfig} from "@src/config";
import {ALL_QUERY_KEY} from "@src/constants/action";
import {createAssetIdToken} from "@src/utils/utils";
import {useCurrentLanguage} from "@src/hooks/use-current-language";

export const useGetAsset = ({organizationId, secret, assetId}) => {
  const {languageId} = useCurrentLanguage();

  const {user} = useSelector(state => state.auth);

  const query = useQuery({
    queryKey: [
      ALL_QUERY_KEY.GET_ASSET,
      {
        organizationId: organizationId * 1,
        assetId: assetId * 1,
      },
    ],

    queryFn: async () => {
      const token = createAssetIdToken(
        organizationId,
        assetId,
        languageId,
        secret,
      );

      let url = `${AppConfig.BASE_URL}/publishing/getAsset?version=03`;

      const params = {
        organizationId,
        languageId,
        token,
        assetId,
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
