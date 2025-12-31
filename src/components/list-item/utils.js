import {AppConfig} from "../../../config";
import {RECORDING_STATUS} from "@src/components/list-item/constant";
function addZero(num) {
  return String(num).padStart(2, "0");
}

export const getCurrentActiveEPGDatestring = item => {
  if (AppConfig.provider === "ICAREUS") {
    const start = new Date(item[0]?.startTime);
    const endTime = new Date(start.getTime() + item[0]?.duration * 1000);

    return (
      addZero(start.getHours()) +
      "." +
      addZero(start.getMinutes()) +
      " - " +
      addZero(endTime.getHours()) +
      "." +
      addZero(endTime.getMinutes())
    );
  } else {
    const start = new Date(item?.startTime);
    const endTime = new Date(item?.endTime);

    return (
      addZero(start.getHours()) +
      "." +
      addZero(start.getMinutes()) +
      " - " +
      addZero(endTime.getHours()) +
      "." +
      addZero(endTime.getMinutes())
    );
  }
};

export const getCurrentActiveEPG = allEvent => {
  const currentTime = new Date();
  const timeOffsetInMilliseconds_currenttime =
    currentTime.getTimezoneOffset() * 60000; // current time offset in millisecond

  const currentTimeWithOffset_currenttime =
    currentTime.getTime() + timeOffsetInMilliseconds_currenttime; // current time considering time offset
  // CURRENT ACTIVE EPG

  return allEvent?.filter(event => {
    const st1 = new Date(event?.startTime);
    const et1 = new Date(st1.getTime() + event?.duration * 1000);

    const timeOffsetInMilliseconds_st = st1.getTimezoneOffset() * 60000;
    const stWithOffset_st = st1.getTime() + timeOffsetInMilliseconds_st; // start time with offset

    const timeOffsetInMilliseconds_et = et1.getTimezoneOffset() * 60000;
    const stWithOffset_et = et1.getTime() + timeOffsetInMilliseconds_et; // end time with offset

    return (
      stWithOffset_st <= currentTimeWithOffset_currenttime &&
      currentTimeWithOffset_currenttime <= stWithOffset_et
    );
  });
};

export const getCurrentProgramType = (startTime, duration) => {
  // calc of time with offset
  const st1 = new Date(startTime);
  const et1 = new Date(st1.getTime() + duration * 1000);

  // START TIME CALC CONSIDERING OFFSET

  const timeOffsetInMilliseconds_st = st1.getTimezoneOffset() * 60000;
  const stWithOffset_st = st1.getTime() + timeOffsetInMilliseconds_st;

  // END TIME CALC CONSIDERING OFFSET

  const timeOffsetInMilliseconds_et = et1.getTimezoneOffset() * 60000;
  const stWithOffset_et = et1.getTime() + timeOffsetInMilliseconds_et;

  // CURRENT TIME CALC CONSIDERING OFFSET
  const currentTime = new Date();
  const timeOffsetInMilliseconds_currenttime =
    currentTime.getTimezoneOffset() * 60000;

  const currentTimeWithOffset_currenttime =
    currentTime.getTime() + timeOffsetInMilliseconds_currenttime;

  // IF CURRENT EPG IS IN FUTRURE

  let isFutureEPGProgram =
    stWithOffset_st <= currentTimeWithOffset_currenttime &&
    currentTimeWithOffset_currenttime <= stWithOffset_et;

  // IF CURRENT EPG IS IN PAST

  let isPastProgram =
    stWithOffset_st < currentTimeWithOffset_currenttime &&
    stWithOffset_et < currentTimeWithOffset_currenttime;

  return {
    isFutureEPGProgram,
    isPastProgram,
  };
};

export const getCurrentRecordingStatus = ({allRecordings, channelId, item}) => {
  const now = Date.now();

  const recording = currentEPGRecording({
    allRecordings,
    channelId,
    item,
  });

  if (item?.recordable) {
    if (!item?.recordable?.from || !item?.recordable?.to) {
      return RECORDING_STATUS.UNAVAILABLE;
    }
    if (item?.recordable.from > now || item?.recordable.to < now) {
      return RECORDING_STATUS.UNAVAILABLE;
    }

    return recording?.id ? RECORDING_STATUS.REMOVE : RECORDING_STATUS.RECORD;
  }

  return RECORDING_STATUS.UNAVAILABLE;
};

export const currentEPGRecording = ({allRecordings, channelId, item}) => {
  const recording = allRecordings?.allRecordings?.find(
    el =>
      el?.channelId * 1 === channelId * 1 &&
      el?.epgStartTime * 1 === item?.startTime * 1 &&
      el.epgEndTime * 1 === item?.endTime * 1,
  );

  return recording;
};
