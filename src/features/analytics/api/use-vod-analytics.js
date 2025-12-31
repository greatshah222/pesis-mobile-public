import axios from "axios";

import {useMutation} from "@tanstack/react-query";

import {AppConfig} from "@src/config";

export const useVodAnalytics = () => {
  const mutation = useMutation({
    mutationFn: async ({json}) => {
      const url = `${AppConfig.BASE_URL_AUDIENCE}`;

      const {
        organizationId,
        deviceId,
        assetId,
        createdBy,
        eventName,
        duration,
        currentPosition,

        userId,
        groupsInfo,

        externalGroupItemId,
      } = json ?? {};

      console.log("json", json);

      // WE HAVE TO MERGE EXTERNAL GROUPITEMID PASSED FROM PAGES WITH ALL FOLDER ID
      // MAY 31 2024 ->USMAN AND TONI WANTS TO SEND ALL GROUPITEMID

      const updatedGroupItemId = [
        ...(groupsInfo?.folders || []),
        ...(groupsInfo?.series || []),
        ...(groupsInfo?.podcasts || []),
        ...(externalGroupItemId ? [externalGroupItemId] : []),
      ];
      const updatedGroupItemIdToString =
        Array.isArray(updatedGroupItemId) &&
        updatedGroupItemId?.length > 0 &&
        updatedGroupItemId?.join(",");

      const folderIds =
        Array.isArray(groupsInfo?.folders) &&
        groupsInfo?.folders?.length > 0 &&
        groupsInfo?.folders?.join(",");

      const podcastIds =
        Array.isArray(groupsInfo?.podcasts) &&
        groupsInfo?.podcasts?.length > 0 &&
        groupsInfo?.podcasts?.join(",");
      const serieIds =
        Array.isArray(groupsInfo?.series) &&
        groupsInfo?.series?.length > 0 &&
        groupsInfo?.series?.join(",");

      console.log("folderIds", folderIds, groupsInfo?.folders);

      let params = {
        ...(organizationId !== undefined && {organizationId}),
        ...(deviceId !== undefined && {deviceId}),
        ...(assetId !== undefined && {assetId}),
        ...(createdBy !== undefined && {createdBy}),
        ...(userId !== undefined && {userId}),
        ...(eventName !== undefined && {eventName}),
        ...(duration !== undefined && {duration}),
        ...(currentPosition !== undefined && {currentPosition}),

        // externalGroupItemId WILL BE PASSED EXTERNALLY ->IN CASE OF PAGEID

        ...(updatedGroupItemIdToString !== undefined &&
          updatedGroupItemIdToString != null &&
          updatedGroupItemIdToString && {
            groupItemId: updatedGroupItemIdToString,
          }),

        // FOR FUTRURE NOT APPLICABLE YET STARTS

        ...(folderIds !== undefined &&
          folderIds !== null &&
          folderIds && {folderIds}),
        ...(podcastIds !== undefined &&
          podcastIds !== null &&
          podcastIds && {podcastIds}),
        ...(serieIds !== undefined &&
          serieIds !== null &&
          serieIds && {serieIds}),

        // FOR FUTRURE NOT APPLICABLE YET ENDS

        _: Date.now(),
      };

      const res = await axios.get(url, {params});
      console.log("params", params);

      console.log("res", res);

      return res;
    },
  });

  return mutation;
};
