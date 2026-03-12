import { SELECTED_ORGANIZATION_KEY } from '../active';
import matsi from '@src/organization-configs/matsi';
import pesis from '@src/organization-configs/pesis';
import salibandy from '@src/organization-configs/salibandy';

const ORGANIZATION_CONFIGS = {
  salibandy,
  pesis,
  matsi,
};

export const SUPPORTED_ORGANIZATION_KEYS = Object.keys(ORGANIZATION_CONFIGS);

const DEFAULT_ORGANIZATION_KEY = 'salibandy';

const resolveOrganizationKey = () => {
  if (typeof SELECTED_ORGANIZATION_KEY !== 'string') {
    return DEFAULT_ORGANIZATION_KEY;
  }

  const normalizedValue = SELECTED_ORGANIZATION_KEY.trim().toLowerCase();

  return ORGANIZATION_CONFIGS[normalizedValue]
    ? normalizedValue
    : DEFAULT_ORGANIZATION_KEY;
};

export const ACTIVE_ORGANIZATION_KEY = resolveOrganizationKey();

const activeOrganizationBundle = ORGANIZATION_CONFIGS[ACTIVE_ORGANIZATION_KEY];

export const defaultTheme = activeOrganizationBundle.defaultTheme;
export const ORGANIZATION_CONFIG = activeOrganizationBundle.ORGANIZATION_CONFIG;
export const SETTINGS_PAGE = activeOrganizationBundle.SETTINGS_PAGE;
export const EXTERNAL_LINKS = activeOrganizationBundle.EXTERNAL_LINKS;
export const SPLASH_SCREEN_CONFIG = activeOrganizationBundle.SPLASH_SCREEN_CONFIG;
export const ORGANIZATION_IMAGES = activeOrganizationBundle.ORGANIZATION_IMAGES;
export const HOME_SCREEN_EVENT_SECTIONS =
  activeOrganizationBundle.HOME_SCREEN_EVENT_SECTIONS;
export const ORGANIZATION_BOTTOM_TABS =
  activeOrganizationBundle.ORGANIZATION_BOTTOM_TABS;
export const LEAGUE_BOTTOM_TABS = activeOrganizationBundle.LEAGUE_BOTTOM_TABS;
