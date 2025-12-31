import axios from "axios";

import {useMutation} from "@tanstack/react-query";

import {AppConfig} from "@src/config";

export const useLiveEventAnalytics = () => {
  const mutation = useMutation({
    mutationFn: async ({json}) => {
      const url = `${AppConfig.BASE_URL_AUDIENCE_EVENT}`;

      const {
        organizationId,
        deviceId,
        eventId,
        eventName,
        suiteChannelId,
        userId,
        assetId,
        roomId,
      } = json ?? {};

      let params = {
        ...(organizationId !== undefined && {organizationId}),
        ...(eventId !== undefined && {eventId}),
        ...(assetId !== undefined && {assetId}),
        ...(deviceId !== undefined && {deviceId}),
        ...(roomId !== undefined && {roomId}),
        ...(suiteChannelId !== undefined && {suiteChannelId}),
        ...(eventName !== undefined && {eventName}),
        ...(userId !== undefined && {userId}),

        messageBoard: 0,
        poll: 0,
        _: Date.now(),
      };

      console.log("params", params);

      const res = await axios.get(url, {params});

      //   console.log("res", res);

      return res;
    },
  });

  return mutation;
};
