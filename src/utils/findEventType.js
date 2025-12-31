import { EVENT_TYPE } from '@src/constants/action';

export const findEventType = event => {
  let currentTime = Date.now();
  let startTime = event?.startTime;
  let endTime = Number(event?.startTime) + Number(event?.duration * 1000);

  if (currentTime > endTime) {
    // EVENT IS IN THE PAST

    return EVENT_TYPE.past;
  } else {
    // CAN BE BOTH LIVE OR FUTURE EVENT
    if (startTime <= currentTime && endTime >= currentTime) {
      // EVENT IS LIVE
      return EVENT_TYPE.live;
    } else {
      // EVENT IS IN FUTURE

      return EVENT_TYPE.upcoming;
    }
  }
};
