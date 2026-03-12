import { GAME_TYPE } from './constant';

export const checkEventUserAccess = res => {
  console.log('res-utils', res?.data);
  if (res?.data?.status === 'ok') {
    return {
      ticketAccessgranted: true,
      locationGranted: true,
      isPaidEvent: false,
    };
  }

  if (res?.data?.status === 'error') {
    if (
      res?.data?.errorCode === 'err-201' ||
      res?.data?.errorCode === 'err-202'
    ) {
      // EXPIRED OR INVALID USER TOKEN
      return {
        ticketAccessgranted: false,
        locationGranted: true,
        isPaidEvent: true,
      };
    }

    // public final int EVENT_ACCESS_NO_ACCESS_CONTROL = -1;
    // public final int EVENT_ACCESS_USERNAME_PASSWORD = 1;
    // public final int EVENT_ACCESS_LOCATION = 2;
    // public final int EVENT_ACCESS_REGISTRATION_EMAIL = 3;
    // public final int EVENT_ACCESS_PAST = 4;
    // public final int EVENT_ACCESS_NO_PACKAGE = 6;
    // public final int EVENT_ACCESS_FUTURE = 7;
    // public final int EVENT_ACCESS_NETS_IDENTITY = 8;
    // public final int EVENT_ACCESS_FORM = 9;
    // public final int EVENT_ACCESS_TICKET = 10;
    // public final int EVENT_ACCESS_SECURITY_TOKEN = 11;
    // public final int EVENT_ACCESS_PACKAGE_LOCATION_BLOCKED = 12;
    // public final int EVENT_ACCESS_NOT_SIGNED_IN = 13;
    // public final int EVENT_ACCESS_TICKET_IN_USE = 101;
    // public final int EVENT_ACCESS_INVALID = 99;

    // 6 MEANS DONT HAVE ACCESS TO PACKAGE , 12 MEANS LOCATION BLOCKED
    let allErrorReasons = res?.data?.reasons?.filter(
      el => el.id === 6 || el.id === 12 || el.id === 10,
    );

    if (allErrorReasons?.length > 0) {
      // IT MEANS EITHER NO PACKAGE ACCESS OR LOCATION BLOCKED

      let checkIfLocationBlocked = allErrorReasons?.find(el => el.id === 12);

      if (checkIfLocationBlocked) {
        return {
          ticketAccessgranted: false,
          locationGranted: false,
          isPaidEvent: true,
        };
      } else {
        return {
          ticketAccessgranted: false,
          locationGranted: true,
          isPaidEvent: true,
        };
      }
    } else {
      // WE DONT GIVE A SHIT ABOUT OTHERS ERROR EXCEPT NO PACKAGE AND NO LOCATION
      return {
        ticketAccessgranted: true,
        locationGranted: true,
        isPaidEvent: false,
      };
    }
  }
};

export const calculateRemainingTimeInSeconds = targetTimestamp => {
  // Get the current timestamp in milliseconds
  const currentTimestamp = new Date().getTime();

  // Calculate the remaining time in milliseconds
  const remainingTime = targetTimestamp - currentTimestamp;

  // Convert the remaining time from milliseconds to seconds
  const remainingTimeInSeconds = Math.floor(remainingTime / 1000);

  return remainingTimeInSeconds;
};

export const getCreatedGameType = game => {
  let currentGameType;

  let isSeriesGame = game?.isOfficial && game?.externalId;

  let isTournamentGame = game?.isTournamentGame;
  if (isSeriesGame) {
    currentGameType = GAME_TYPE.SERIES;
  } else if (isTournamentGame) {
    currentGameType = GAME_TYPE.TOURNAMENT;
  } else {
    currentGameType = GAME_TYPE.PRACTISE;
  }

  return currentGameType;
};

export const isPractiseGame = game => {
  const currentGameType = getCreatedGameType(game);

  return !!(currentGameType === GAME_TYPE.PRACTISE);
};
