import axios from "axios";

import {useQuery} from "@tanstack/react-query";

import {AppConfig} from "@src/config";
import {useCurrentLanguage} from "@src/hooks/use-current-language";

export const useGetCategoriesById = ({
  organizationId,
  groupItemId,

  secret,
}) => {
  const {languageId} = useCurrentLanguage();

  const query = useQuery({
    queryKey: [
      "get-categories-by-id",
      {
        organizationId: organizationId * 1,
        groupItemId: groupItemId * 1,
        languageId,
        secret,
      },
    ],

    queryFn: async () => {
      let url = `${AppConfig.BASE_URL}/archive`;

      const params = {
        organizationId,
        languageId,
        token: secret,
        groupItemIds: groupItemId,
        showHidden: true, // TODO CHECK THIS
        action: "getGroup",
        _: Date.now(),
      };

      const response = await axios.get(url, {params});

      return response?.data;
    },
  });

  return query;
};
