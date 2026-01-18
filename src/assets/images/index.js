import { AppConfig } from '@src/config';

export const IMAGES = {
  ORGANIZATION_LOGO: require('./defaultImage/logo.png'),
  CUSTOM_ARROW_ICON: require('./defaultImage/ArrowIcon.png'),

  DEFAULT_ASSET_IMAGE: require('./defaultImage/default_white1.png'),
  SPLASH_SCREEN: require('./animations/splash.json'),
  CLUB_BANNER: `${AppConfig.BASE_URL_CDN_SUITE_CACHE}/${AppConfig.organization.SUITE_CACHE_BASE_FOLDER}/banners/default.jpeg`,
};

export const ONBOARDING_ANIMATION = {
  ANIMATION_1: require('./animations/screen_1.json'),
  ANIMATION_2: require('./animations/screen_2.json'),
  ANIMATION_3: require('./animations/screen_3.json'),
};
// TODO FIX ME
export const DEFAULT_CHROMECAST_IMAGE =
  'https://dvcf59enpgt5y.cloudfront.net/image/image_gallery?img_id=318050601';
