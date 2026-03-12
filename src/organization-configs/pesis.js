import {
  DEFAULT_FONTS,
  createDefaultHomeScreenSections,
  createOrganizationBundle,
  createTheme,
  resolveEnvironmentValue,
} from '@src/organization-configs/shared';

const defaultTheme = createTheme({
  lightColors: {
    primary: '#25235d', // BRAND
    background: '#181641', // BRAND ALT
    brandHover: '#dcf000',

    // COMMON COLOR

    grey: '#94A3B8',

    error: '#ff190c',
    foreground: '#ffffff',
    white: '#ffffff',
    black: '#000000',
  },
  darkColors: {
    primary: '#25235d', // BRAND
    background: '#080808',
    brandHover: '#dcf000',

    // COMMON COLOR

    grey: '#bdc6cf',
    error: '#bf2c24',
    foreground: '#ffffff',
    white: '#ffffff',
    black: '#000000',
  },
  mode: 'light',
});

const ORGANIZATION_CONFIG = {
  cacheBaseFolder: 'pesistv',
  organizationId: resolveEnvironmentValue(4692809, 241923714),
  key: resolveEnvironmentValue('SgtKzUCp29', '3kecn78KJp'),
  name: 'PesisTV',
  defaultLanguage: 'fi_FI',
  DEVICE_DEFAULT_THEME: 'light',
  fonts: {
    ...DEFAULT_FONTS,
  },
};

const SETTINGS_PAGE = {
  helpLinks: {
    termsOfService: 'https://pesis.tv/tos',
    contact: 'https://pesis.tv/contact',
    faq: 'https://pesis.tv/faq',
  },
};

const EXTERNAL_LINKS = {
  website: 'https://pesis.tv',
};

const HOME_SCREEN_EVENT_SECTIONS = createDefaultHomeScreenSections({
  organizationId: ORGANIZATION_CONFIG.organizationId,
  secret: ORGANIZATION_CONFIG.key,
  bannerGroupItemId: 293961191,
});

export default createOrganizationBundle({
  defaultTheme,
  organization: ORGANIZATION_CONFIG,
  settingsPage: SETTINGS_PAGE,
  externalLinks: EXTERNAL_LINKS,
  splashBackgroundColor: defaultTheme.lightColors.background,
  homeScreenEventSections: HOME_SCREEN_EVENT_SECTIONS,
});
