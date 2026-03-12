import {
  createDefaultHomeScreenSections,
  createOrganizationBundle,
  createTheme,
  resolveEnvironmentValue,
} from '@src/organization-configs/shared';

const EERIKKILA_LOGO = `<svg id="Layer_2" width="24pt" height="24pt" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 158.5 140">
  <defs>
    <style>
      .st0 {
        fill: currentColor;
      }
    </style>
  </defs>
  <g id="Layer_1-2">
    <path class="st0" d="M117.7,104.5c-5.9,0-10.5-4.6-10.5-10.5s4.6-10.5,10.5-10.5,10.5,4.6,10.5,10.5-4.6,10.5-10.5,10.5ZM47.2,104v-13h8v-44h-8v-13h55v19h-14v-6h-18v15h25v13h-25v16h18v-7h14v20s-55,0-55,0ZM44.7,140h69c3.7,0,7-1.9,8.8-5.1l34.6-59.8c.9-1.6,1.4-3.4,1.4-5.1s-.5-3.5-1.4-5.1L122.5,5.1c-1.8-3.2-5.1-5.1-8.8-5.1H44.7c-3.7,0-7,1.9-8.8,5.1L1.3,64.9c-.9,1.6-1.3,3.3-1.3,5.1s.4,3.5,1.3,5.1l34.6,59.8c1.8,3.2,5.1,5.1,8.8,5.1Z"/>
  </g>
</svg>`;

const FUTSAL_LOGO = `<?xml version="1.0" encoding="UTF-8"?><svg id="Layer_2" width="24pt" height="24pt" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132.35 145.03"><defs><style>.ft-0{fill:#fff;}</style></defs><path class="ft-0" d="M71.67.08c25.22,1.38,47.65,16.34,59.18,38.48-18.98-5.73-39.3-12.79-59.48-10.5-20.27,2.29-36.79,15.94-25.28,37.24,6.18,11.44,14.7,16.88,24.01,25.01.15.13.62.15.16.5-17.5-5.21-35.29-12.4-49.49-24.08-8.35-6.87-14.78-14.35-16.22-25.5-.23-1.75-.13-3.51-.46-5.23C14.47,18.1,33.83,4.89,54.19,1.25c0,0,6.63-1.05,8.86-1.14,2.85-.13,5.76-.16,8.61,0v-.03Z"/><path class="ft-0" d="M132.35,103.47c-17.62,38.03-64.11,52.66-101.07,32.49-13.42-7.32-25.44-20.7-31.28-34.86.23-.27.95.07,1.24.16,23.06,7.15,58.78,20.61,81.38,6.81,21.38-13.06,9.42-33.47-4.28-46.63-3.59-3.45-8.11-6.47-11.51-9.78-.17-.16-.57-.43-.22-.64,13.58,3.99,27.22,9.18,39.25,16.68,12.81,7.99,25.45,19.71,26.49,35.77h0Z"/></svg>`;
const defaultTheme = createTheme({
  lightColors: {
    primary: '#0048cc', // BRAND
    // background: '#0048cc', // BRAND ALT
    background: '#00008c', // BRAND ALT

    brandHover: '#11d9d2',
    // COMMON COLOR

    grey: '#94A3B8',
    error: '#ff190c',
    foreground: '#ffffff', // OPPOSITE OF WHITE BUT  NOT WHITE HERE BECAUSE OF OUR CUSTOM COLOR
    white: '#ffffff', // // ORIGINAL WHITE NO CHANGE
    black: '#000000', // ORIGINAL BLACK NO CHANGE
  },
  darkColors: {
    primary: '#0048cc', // BRAND
    background: '#080808',
    brandHover: '#11d9d2',

    // COMMON COLOR

    grey: '#bdc6cf',
    error: '#bf2c24',
    foreground: '#ffffff', // OPPOSITE OF BLACK
    white: '#ffffff', // // ORIGINAL WHITE NO CHANGE
    black: '#000000', // ORIGINAL BLACK NO CHANGE
  },
  mode: 'dark',
});

const ORGANIZATION_CONFIG = {
  cacheBaseFolder: 'matsitv',
  organizationId: resolveEnvironmentValue(4692809, 333910242),
  key: resolveEnvironmentValue('SgtKzUCp29', 'J3UYMDAZva'),
  name: 'MATSI TV',
  defaultLanguage: 'fi_FI',
  DEVICE_DEFAULT_THEME: 'light',
  fonts: {
    primary: 'HeadingPro-Regular',
    secondary: 'HeadingPro-Bold',
  },
};

const SETTINGS_PAGE = {
  helpLinks: {
    termsOfService: 'https://matsi.tv/document?query=Palveluehdot',
    contact: 'https://matsi.tv/document?query=Ota%20yhteytt%C3%A4',
    faq: 'https://matsi.tv/document?query=Tietopaketti',
  },
};

const EXTERNAL_LINKS = {
  website: 'https://matsi.tv',
};

const ORGANIZATION_BOTTOM_TABS = [
  {
    key: 'eerikkila',
    label: 'Eerikkilä',
    organizationId: 333936904,
    icon: { kind: 'svg', name: 'eerikkila' },
    logo: EERIKKILA_LOGO,
  },
];

const LEAGUE_BOTTOM_TABS = [
  {
    key: 'Futsal-Liiga',
    title: 'Futsal-Liiga',
    leagueId: 368588901,
    bannerGroupItemId: 360592202,
    icon: {
      kind: 'svg',
      name: 'futsalliiga',
    },
    logo: FUTSAL_LOGO,
  },
];

const HOME_SCREEN_EVENT_SECTIONS = createDefaultHomeScreenSections({
  organizationId: ORGANIZATION_CONFIG.organizationId,
  secret: ORGANIZATION_CONFIG.key,
  bannerGroupItemId: 333927701,
});

export default createOrganizationBundle({
  defaultTheme,
  organization: ORGANIZATION_CONFIG,
  settingsPage: SETTINGS_PAGE,
  externalLinks: EXTERNAL_LINKS,
  splashBackgroundColor: defaultTheme.lightColors.white,
  homeScreenEventSections: HOME_SCREEN_EVENT_SECTIONS,
  organizationBottomTabs: ORGANIZATION_BOTTOM_TABS,
  leagueBottomTabs: LEAGUE_BOTTOM_TABS,
});
