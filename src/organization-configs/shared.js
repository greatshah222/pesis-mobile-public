import { AppConfig } from '@src/config';
import { EVENT_TYPE, HOME_SECTION_KEY } from '@src/constants/action';

const DEFAULT_SPACING = {
  xs: 2,
  sm: 4,
  md: 8,
  lg: 16,
  xl: 32,
};

export const DEFAULT_FONTS = {
  primary: 'Urbanist',
  secondary: 'HeadingPro-Bold',
};

export const resolveEnvironmentValue = (developmentValue, productionValue) =>
  process.env.NEXT_PUBLIC_ENV === 'development'
    ? developmentValue
    : productionValue;

export const createTheme = ({ lightColors, darkColors, mode = 'light' }) => ({
  lightColors,
  darkColors,
  mode,
  spacing: DEFAULT_SPACING,
});

export const createDefaultHomeScreenSections = ({
  organizationId,
  secret,
  bannerGroupItemId,
  extraSections = [],
}) => [
  {
    key: HOME_SECTION_KEY.BANNER,
    type: HOME_SECTION_KEY.BANNER,
    organizationId,
    secret,
    groupItemId: bannerGroupItemId,
  },
  { key: 'live', type: EVENT_TYPE.live },
  { key: 'upcoming', type: EVENT_TYPE.upcoming },
  { key: 'past', type: EVENT_TYPE.past },
  ...extraSections,
];

export const createOrganizationBundle = ({
  defaultTheme,
  organization,
  settingsPage,
  externalLinks,
  splashBackgroundColor = '#ffffff',
  homeScreenEventSections,
  organizationBottomTabs = [],
  leagueBottomTabs = [],
}) => ({
  defaultTheme,
  ORGANIZATION_CONFIG: organization,
  SETTINGS_PAGE: settingsPage,
  EXTERNAL_LINKS: externalLinks,
  SPLASH_SCREEN_CONFIG: {
    backgroundColor: splashBackgroundColor,
  },
  ORGANIZATION_IMAGES: {
    logo: `${AppConfig.BASE_URL_CDN_SUITE_CACHE}/${organization.cacheBaseFolder}/mobile/logo.png`,
    splashScreen: `${AppConfig.BASE_URL_CDN_SUITE_CACHE}/${organization.cacheBaseFolder}/mobile/splash.json`,
    chromecast: `${AppConfig.BASE_URL_CDN_SUITE_CACHE}/${organization.cacheBaseFolder}/mobile/chromecast.png`,
  },
  HOME_SCREEN_EVENT_SECTIONS: homeScreenEventSections,
  ORGANIZATION_BOTTOM_TABS: organizationBottomTabs,
  LEAGUE_BOTTOM_TABS: leagueBottomTabs,
});
