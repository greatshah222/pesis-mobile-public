import { EVENT_TYPE } from '@src/constants/action';

import {
  DEFAULT_FONTS,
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

const INSSIDIVARI_LOGO = `<svg id="Layer_2" width="24pt" height="24pt" viewBox="0 0 154.46 136.06" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M81.52,10.54l-18.12,43.63c-.02.06-.01.12.03.17,7.51,7.94,8.44,19.34,3.52,27.87-7.14,12.36-20.66,13.08-27.44,10.45-.06-.02-.14,0-.18.05l-26.07,31.85c-.09.11,0,.28.14.26l42.89-4.95c.07,0,.13-.06.14-.14,1.13-7.62,8.17-16.18,18.6-16.18,8.31,0,12.61,5.18,13.65,6.43.05.06.05.14,0,.2-.06.08-.16.08-.23.02-1.44-1.26-5.44-4.31-11.39-4.31-10.19,0-15.87,8.69-15.86,15.88,0,1.57-.68,2.53-2.41,2.82l-54.33,9.05c-3.4.57-5.76-3.3-3.7-6.07l32.81-43.97c1.91-2.56,4.59-3.11,7.24-1.59,4.87,2.79,12.3,1.23,15.53-4.37,3.43-5.94.93-12.64-4.1-15.43-3.36-1.87-4.43-5.17-3.02-8.77L68.18,5.15c1.43-3.52,5.13-6.4,9.63-4.59,4.5,1.81,5.17,6.49,3.72,9.99ZM99.88,115.75c-4.1-.65-8.22,1.47-8.86,6.03-.64,4.56,2.74,7.7,6.87,8.2l49.52,6.03c5.65.69,9.23-5.89,5.58-10.26l-35.3-42.27c-1.62-1.94-3.77-2.38-6.06-1.07-7.21,4.16-15.21,1.24-18.68-4.77-4.44-7.68-.55-16.53,4.69-19.54,1.15-.66,1.56-1.72.94-3.07l-15.77-33.83c-.09-.18-.36-.07-.3.12l11.62,33.77c.02.07,0,.15-.07.19-8.37,5.37-11.82,17.11-6.11,27,5.14,8.9,15.79,12.1,24.49,9.47.07-.02.14,0,.18.06l21.24,29.05c.08.12-.01.27-.15.25-3.75-.59-33.83-5.36-33.83-5.36Z"/></svg>`;

const defaultTheme = createTheme({
  lightColors: {
    primary: '#0000ff', // BRAND
    background: '#00008c', // BRAND ALT
    brandHover: '#00cfff',

    // COMMON COLOR

    grey: '#94A3B8',

    error: '#ff190c',
    foreground: '#ffffff',
    white: '#ffffff',
    black: '#000000',
  },
  darkColors: {
    primary: '#0000ff', // BRAND
    background: '#080808',
    brandHover: '#00cfff',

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
  cacheBaseFolder: 'salibandytv',
  organizationId: resolveEnvironmentValue(4692809, 181282321),
  key: resolveEnvironmentValue('SgtKzUCp29', 'XqjVf6W8yu'),
  name: 'SALIBANDYTV',
  defaultLanguage: 'fi_FI',
  DEVICE_DEFAULT_THEME: 'light',
  fonts: {
    ...DEFAULT_FONTS,
  },
};

const SETTINGS_PAGE = {
  helpLinks: {
    termsOfService:
      'https://salibandy.tv/fi/document?query=K%C3%A4ytt%C3%B6ehdot',
    contact: 'https://salibandy.fi/fi/info/lahetykset/salibandytv-tuki/',
    faq: 'https://salibandy.fi/fi/info/lahetykset/tietopaketti-kaikki-olennainen-salibandytvsta/',
  },
};

const EXTERNAL_LINKS = {
  website: 'https://salibandy.tv',
};

const ORGANIZATION_BOTTOM_TABS = [
  {
    key: 'eerikkila',
    label: 'Eerikkilä',
    organizationId: 348468001,
    icon: { kind: 'svg', name: 'eerikkilla' },
    logo: EERIKKILA_LOGO,
  },
];

const LEAGUE_BOTTOM_TABS = [
  {
    key: 'inssi-divari',
    title: 'Inssi-Divari',
    leagueId: 371821108,
    bannerGroupItemId: 395707301,
    icon: {
      kind: 'svg',
      name: 'inssidivari',
    },
    logo: INSSIDIVARI_LOGO,
  },
];

const HOME_SCREEN_EVENT_SECTIONS = createDefaultHomeScreenSections({
  organizationId: ORGANIZATION_CONFIG.organizationId,
  secret: ORGANIZATION_CONFIG.key,
  bannerGroupItemId: 182604136,
  extraSections: [
    {
      key: 'live-inssidivari',
      type: EVENT_TYPE.live,
      levelId: '444,401',
      showHeader: true,
      header: 'Inssi-Divari',
      useSubHeader: true,
    },
    {
      key: 'upcoming-inssidivari',
      type: EVENT_TYPE.upcoming,
      levelId: '444,401',
      useSubHeader: true,
    },
    {
      key: 'past-inssidivari',
      type: EVENT_TYPE.past,
      levelId: '444,401',
      useSubHeader: true,
    },
    {
      key: 'live-eerikkila',
      type: EVENT_TYPE.live,
      showHeader: true,
      header: 'Eerikkilä',
      useSubHeader: true,
      organizationId: 348468001,
    },
    {
      key: 'upcoming-eerikkila',
      type: EVENT_TYPE.upcoming,
      useSubHeader: true,
      organizationId: 348468001,
    },
    {
      key: 'past-eerikkila',
      type: EVENT_TYPE.past,
      useSubHeader: true,
      organizationId: 348468001,
    },
    {
      key: 'live-salibandyliitto',
      type: EVENT_TYPE.live,
      showHeader: true,
      header: 'Salibandyliitto',
      useSubHeader: true,
      organizationId: 181282995,
    },
    {
      key: 'upcoming-salibandyliitto',
      type: EVENT_TYPE.upcoming,
      useSubHeader: true,
      organizationId: 181282995,
    },
    {
      key: 'past-salibandyliitto',
      type: EVENT_TYPE.past,
      useSubHeader: true,
      organizationId: 181282995,
    },
  ],
});

export default createOrganizationBundle({
  defaultTheme,
  organization: ORGANIZATION_CONFIG,
  settingsPage: SETTINGS_PAGE,
  externalLinks: EXTERNAL_LINKS,
  splashBackgroundColor: defaultTheme.lightColors.primary,
  homeScreenEventSections: HOME_SCREEN_EVENT_SECTIONS,
  organizationBottomTabs: ORGANIZATION_BOTTOM_TABS,
  leagueBottomTabs: LEAGUE_BOTTOM_TABS,
});
