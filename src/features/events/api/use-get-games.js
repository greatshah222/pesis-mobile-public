import axios from 'axios';

import { useInfiniteQuery } from '@tanstack/react-query';

import { AppConfig } from '@src/config';

import {
  ALL_QUERY_KEY,
  EVENT_TYPE,
  TOTAL_NUMBER_OF_EVENTS_TO_FETCH,
} from '@src/constants/action';
import { roundToLatestMinute } from '@src/features/events/utils/round-to-latest-minute';

const getAllInfinitiesGames = async ({
  organizationId,
  begin,
  end,
  type,
  categoryId,
  eventIds,

  areaId,
  gameGender,
  ageBracket,
  levelId,
  seriesId,
  organizationIds,
}) => {
  try {
    let url = `${AppConfig.BASE_URL}/games`;

    const currentTime = roundToLatestMinute();

    const params = {
      limit: end,
      skip: begin,
      organizationId,
      action: 'search',
    };
    if (type === EVENT_TYPE.live) {
      params.ongoing = true;
    } else if (type === EVENT_TYPE.past) {
      params.order = 'desc';
      params.to = currentTime;
    } else if (type === EVENT_TYPE.upcoming) {
      params.order = 'asc';
      params.from = currentTime;
    } else {
      params.order = 'desc';
    }

    if (categoryId) {
      params.categoryIds = categoryId;
    }

    if (areaId) {
      params.areaId = areaId;
    }
    if (gameGender) {
      params.gameGender = gameGender;
    }
    if (ageBracket) {
      params.ageBracket = ageBracket;
    }
    if (levelId) {
      params.levelId = levelId;
    }
    if (seriesId) {
      params.seriesId = seriesId;
    }

    if (eventIds) {
      params.eventIds = eventIds;
    }
    if (organizationIds) {
      params.organizationIds = organizationIds;
      params.version = '03';
    }

    const res = await axios.get(url, { params });

    return res;
  } catch (error) {
    console.log(error);
  }
};

export const useGetGames = ({
  organizationId,
  type,
  areaId,
  gameGender,
  ageBracket,
  levelId,
  admin,
  seriesId,
  organizationIds,
}) => {
  const numberOfItems = TOTAL_NUMBER_OF_EVENTS_TO_FETCH;

  const fetchEvents = async ({ pageParam = 0 }) => {
    const res = await getAllInfinitiesGames({
      organizationId,
      begin: pageParam,
      end: pageParam + numberOfItems,

      type,
      admin,

      ...(areaId && { areaId }),
      ...(gameGender && { gameGender }),
      ...(ageBracket && { ageBracket }),
      ...(levelId && { levelId }),
      ...(seriesId && { seriesId }),
      ...(organizationIds && { organizationIds }),
    });

    return res;
  };

  const getNextPageParam = (lastPage, allPages) => {
    const total = lastPage?.data?.total;

    if (allPages?.length * numberOfItems < total) {
      return allPages.length * numberOfItems;
    }

    return undefined;
  };

  const selectData = data => ({
    pages: data.pages.flatMap(page => page.data.games),
    pageParams: data.pageParams,
    total: data?.pages?.[0]?.data?.total,
  });

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    refetch,
    isRefetching,
  } = useInfiniteQuery({
    queryKey: [
      ALL_QUERY_KEY.GET_GAMES,
      {
        organizationId: organizationId * 1,
        type,
        admin,

        ...(areaId && { areaId }),
        ...(gameGender && { gameGender }),
        ...(ageBracket && { ageBracket }),
        ...(levelId && { levelId }),
        ...(seriesId && { seriesId }),
        ...(organizationIds && { organizationIds }),
      },
    ],

    queryFn: fetchEvents,
    initialPageParam: 0,
    getNextPageParam,

    select: selectData,
  });

  return {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    refetch,
    isRefetching,
  };
};
