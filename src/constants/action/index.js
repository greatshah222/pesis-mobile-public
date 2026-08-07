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
export const ASSET_ASPECT_RATIO = {
  ASSET_COVER: 2 / 3,
  ASSET_THUMBNAIL: 16 / 9,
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

export const ALL_QUERY_KEY = {
  GET_GROUPITEM_ASSETS: 'get-groupitem-assets',
  GET_BANNERS: 'get-banners',
  GET_CATEGORIES_BY_TYPE: 'get-categories-by-type',
  GET_CATEGORIES_BY_COMMA_SEPERATED_IDS:
    'get-categories-by-comma-seperated-ids',
  GET_GROUPED_GROUPITEM_ASSETS: 'get-grouped-groupitem-assets',
  GET_LATEST_ASSETS: 'get-latest-assets',
  GET_GROUPITEM: 'get-groupitem',
  GET_ORGANIZATION: 'get-organization',
  GET_ORGANIZATION_BY_ID: 'get-organization-by-id',
  GET_ASSET_PLAYBACK_URL: 'get-asset-playback-url',
  GET_LIVE_EVENT_PLAYBACK_URL: 'get-live-event-playback-url',
  GET_PORTAL: 'get-portal',
  GET_USER_PROFILE: 'get-user-profile',
  GET_USER_TICKET: 'get-user-ticket',
  GET_ASSET: 'get-asset',
  GET_ASSETS: 'get-assets',

  GET_GAMES: 'get-games',
  GET_LEAGUES: 'get-leagues',
  GET_LEAGUE: 'get-league',
  GET_GAME: 'get-game',
  GET_EVENT_ACCESS: 'get-event-access',
  GET_CATEGORIES_BY_ID: 'get-categories-by-id',
};

export const HOME_SECTION_KEY = {
  BANNER: 'banner',
  ASSETS: 'assets',
  LATEST_ASSETS: 'latest-assets',
  ALL_SERIES: 'allSeries',
  GROUPITEM_ASSETS: 'groupItemAssets',

  LIVE: 'LIVE',
  UPCOMING: 'UPCOMING',
  PAST: 'PAST',
};
