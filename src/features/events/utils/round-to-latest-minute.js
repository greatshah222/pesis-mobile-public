export function roundToLatestMinute() {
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
