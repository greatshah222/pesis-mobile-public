export const IMAGE_SIZE = {
  SMALL: 'small',
  LARGE: 'large',
  MEDIUM: 'medium',
  SEMI_MEDIUM: 'semiMedium',

  POSTER: 'poster',
  BANNER: 'banner',
};

export const ASSET_IMAGE_TYPE = {
  ASSET_COVER: 'AssetCover',
  ASSET_THUMBNAIL: 'AssetThumbnail',
};

export const MOVIE_TYPE = {
  MOVIE: 'movie',
  TRAILER: 'trailer',
};

export const IMAGE_TYPE = {
  POSTER: 'POSTER',
  SCREEN_CAPTURE: 'SCREENCAPTURE',
  LOGO: 'LOGO',
  GENRE: 'GENRE_IMAGE',
  EPG_IMAGE: 'EPG_IMAGE',
};

export const ACTIONS = {
  AUTHENTICATE: 'authenticate',
  USER: 'IsmSubscriber',
  ADMIN: 'ismaccount administrator',
  SUPER_ADMIN: 'Affiliate Administrator',
  GET_PAYMENT_METHODS: 'getPaymentMethods',
  GET_PACKAGES: 'getPackages',
  INIT_PURCHASE: 'initPurchase',
  RETURN: 'return',

  LIVE: 'live',
  UPCOMING: 'upcoming',
  PAST: 'past',
};

export const EVENT_TYPE = {
  past: 'past',
  live: 'live',
  upcoming: 'upcoming',
  all: 'all',
};

export const DEFAULT_LIMIT = 4;
export const DEFAULT_ASPECT_RATIO = 16 / 9;
export const DEFAULT_ASSET_SIZE = IMAGE_SIZE.LARGE;
export const DEFAULT_ASSET_TYPE = ASSET_IMAGE_TYPE.ASSET_THUMBNAIL;
export const TOTAL_NUMBER_OF_EVENTS_TO_FETCH = DEFAULT_LIMIT;
export const NAVIGATION_HEADER_HEIGHT = 50;

export const getEventTitle = typeId => {
  const eventTitleMap = {
    'past-events': 'events.past',
    'live-events': 'events.live',
    'upcoming-events': 'events.upcoming',
    past: 'events.past',
    live: 'events.live',
    upcoming: 'events.upcoming',
  };

  return eventTitleMap[typeId];
};

export const DEFAULT_LANGUAGE = 'en_US';
