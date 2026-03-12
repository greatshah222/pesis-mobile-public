import { ORGANIZATION_IMAGES } from '@src/organization-config';

const LOCAL_DEFAULT_ASSET_IMAGE = require('../../../assets/images/fallback.png');

export const IMAGES = {
  ORGANIZATION_LOGO: ORGANIZATION_IMAGES.logo,
  DEFAULT_ASSET_IMAGE: LOCAL_DEFAULT_ASSET_IMAGE,
  SPLASH_SCREEN: ORGANIZATION_IMAGES.splashScreen,

  CUSTOM_ARROW_ICON: require('./defaultImage/ArrowIcon.png'),
};

export const ONBOARDING_ANIMATION = {
  ANIMATION_1: require('./animations/screen_1.json'),
  ANIMATION_2: require('./animations/screen_2.json'),
  ANIMATION_3: require('./animations/screen_3.json'),
};
export const DEFAULT_CHROMECAST_IMAGE = ORGANIZATION_IMAGES.chromecast;
