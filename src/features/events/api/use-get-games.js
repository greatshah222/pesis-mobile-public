import axios from 'axios';

import { useInfiniteQuery } from '@tanstack/react-query';

import { AppConfig } from '@src/config';

import {
  EVENT_TYPE,
  TOTAL_NUMBER_OF_EVENTS_TO_FETCH,
} from '@src/constants/action';

function roundToLatestMinute() {
  const currentTime = Date.now();
  const currentDateTime = new Date(currentTime);
  const currentHour = currentDateTime.getHours();
  const currentMinute = currentDateTime.getMinutes();

  currentDateTime.setSeconds(0);
  currentDateTime.setMilliseconds(0);

  if (currentMinute === 59) {
    currentDateTime.setHours(currentHour + 1);
    currentDateTime.setMinutes(0);
  }

  return currentDateTime.getTime();
}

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
}) => {
  try {
    let url = `${AppConfig.BASE_URL}/games`;

    const currentTime = roundToLatestMinute();

    const params = {
      limit: end,
      skip: begin,
      organizationId,
      action: 'search',
      includeThumbnail: true,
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
      'get-games',
      {
        organizationId: organizationId * 1,
        type,
        admin,

        ...(areaId && { areaId }),
        ...(gameGender && { gameGender }),
        ...(ageBracket && { ageBracket }),
        ...(levelId && { levelId }),
        ...(seriesId && { seriesId }),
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
