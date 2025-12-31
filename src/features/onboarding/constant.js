import { ONBOARDING_ANIMATION } from '@src/assets/images';

export const ONBOARDING_COLORS = {
  // SCREEN_1: {
  //   textColor: "#005b4f",
  //   backgroundColor: "#ffa3ce",
  // },
  // SCREEN_2: {
  //   textColor: "#1e2169",
  //   backgroundColor: "#bae4fd",
  // },
  // SCREEN_3: {
  //   textColor: "#F15937",
  //   backgroundColor: "#faeb8a",
  // },

  SCREEN_1: {
    textColor: '#00cfff',
    backgroundColor: '#006',
  },
  SCREEN_2: {
    textColor: '#00cfff',
    backgroundColor: '#006',
  },
  SCREEN_3: {
    textColor: '#00cfff',
    backgroundColor: '#006',
  },
};

export const data = [
  {
    id: 1,
    animation: ONBOARDING_ANIMATION.ANIMATION_1,
    text: 'onboardingScreen.screen1.text',
    subtitle: 'onboardingScreen.screen1.subtitle',
    ...ONBOARDING_COLORS.SCREEN_1,
  },
  {
    id: 2,
    animation: ONBOARDING_ANIMATION.ANIMATION_2,

    text: 'onboardingScreen.screen2.text',
    subtitle: 'onboardingScreen.screen2.subtitle',
    ...ONBOARDING_COLORS.SCREEN_2,
  },
  {
    id: 3,
    animation: ONBOARDING_ANIMATION.ANIMATION_3,
    text: 'onboardingScreen.screen3.text',
    subtitle: 'onboardingScreen.screen3.subtitle',
    ...ONBOARDING_COLORS.SCREEN_3,
  },
];
