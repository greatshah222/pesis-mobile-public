import axios from "axios";

import {useQuery} from "@tanstack/react-query";
import {useSelector} from "react-redux";

import {AppConfig} from "@src/config";
import {ALL_QUERY_KEY} from "@src/constants/action";
import {createAssetIdToken} from "@src/utils/utils";
import {useCurrentLanguage} from "@src/hooks/use-current-language";

export const useGetAssetPlaybackUrl = ({assetId, organizationId, secret}) => {
  const {languageId} = useCurrentLanguage();

  const {user} = useSelector(state => state.auth);
  const token = createAssetIdToken(organizationId, assetId, "", secret);

  const query = useQuery({
    queryKey: [
      ALL_QUERY_KEY.GET_ASSET_PLAYBACK_URL,
      {
        assetId: assetId * 1,
        organizationId: organizationId * 1,
      },
    ],
    enabled: !!assetId,

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/publishing/getAssetPlaybackUrls?version=03`;

      const params = {
        organizationId,
        languageId,
        assetId,
        token,
        ...(user?.user_id ? {userId: user?.user_id} : {}),
      };

      const response = await axios.get(url, {params});

      return response?.data;
    },
  });

  return query;
};
