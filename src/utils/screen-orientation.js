import { Platform } from 'react-native';
import Orientation from 'react-native-orientation-locker';

import {
  EVENT_VIDEO,
  LIVE_EVENT,
  VIDEO,
} from '@src/constants/routeNames';

const LANDSCAPE_ROUTE_NAMES = new Set([VIDEO, EVENT_VIDEO, LIVE_EVENT]);

export const isLandscapeRoute = routeName =>
  LANDSCAPE_ROUTE_NAMES.has(routeName);

export const lockToPlayerOrientation = () => {
  if (Platform.OS === 'ios') {
    Orientation.lockToLandscapeLeft();
  } else {
    Orientation.lockToLandscape();
  }
};

export const lockToPortraitOrientation = () => {
  Orientation.lockToPortrait();
};

export const syncOrientationForRoute = routeName => {
  if (isLandscapeRoute(routeName)) {
    lockToPlayerOrientation();
    return;
  }

  lockToPortraitOrientation();
};
