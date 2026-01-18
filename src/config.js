export const AppConfig = {
  // BASE_URL: "https://api.icareus.com/api",
  // BASE_URL_MY: "https://my.icareus.com/api",

  BASE_URL: 'https://api.icareus.com/api',
  BASE_URL_MY: 'https://api.icareus.com/api',
  BASE_URL_SUITERC: 'https://suiterc.icareus.com',
  BASE_URL_AUDIENCE: `https://audience.icareus.com/pixel/vod`,
  BASE_URL_AUDIENCE_EVENT: `https://audience.icareus.com/pixel/event`,
  BASE_URL_AUDIENCE_CHANNEL: `https://audience.icareus.com/api/audience/analytics/audience`,
  DEVICE_ID_URL: `https://audience.icareus.com/api`,
  API_VERSION: 5,

  APP_IDENTIFIER: 'ANDROID_MOBILE_V1',

  BASE_URL_CDN_SUITE_CACHE:
    process.env.NEXT_PUBLIC_ENV === 'development'
      ? 'https://suiterc.icareus.com'
      : 'https://d15n7gkgywbuz.cloudfront.net',

  BASE_URL_NEXT_JS_WEBSITE: 'https://pesis.tv',

  BASE_URL_IMAGE: 'https://suite.icareus.com/image/image_gallery?img_id=',
  organization: {
    SUITE_CACHE_BASE_FOLDER: 'pesistv',

    // flliga beta
    organizationId:
      process.env.NEXT_PUBLIC_ENV === 'development' ? 4692809 : 241923714,
    key:
      process.env.NEXT_PUBLIC_ENV === 'development'
        ? 'SgtKzUCp29'
        : '3kecn78KJp',
    companyId: 10154,
    groupId:
      process.env.NEXT_PUBLIC_ENV === 'development' ? 4692810 : 241923715,

    name: 'PesisTV',
    language: 'fi_FI',
    test_email: 'pmp@testi.fi',
    test_password: 'testi',

    torneopalSeasonId: '2024-2025',
  },
  components: {
    banner: {
      groupItemId: 261368617,
      groupItemIdWomen: 261597301,
      id: 'homepagebanner',
      slickSettings: {
        loop: true,
        autoplay: false,
        removeClippedSubviews: true,
        autoplayTimeout: 10,
        showsPagination: true,
      },
    },

    genre: {
      menCategoryId: 109643876,
      womenCategoryId: 164830797,
    },
  },

  provider: 'ICAREUS',

  VODAnalyticsHeartbeat: 60000, // 1 minute
  VODAnalyticsWatchingHeartbeat: 60000, // 50 seconds,
  ChannelAnalyticsHeartbeat: 60000, // 1 minute,

  TORNEOPAL_API_KEY: 'fvyazczpvqasxztjvhs4w9qr8tke7n3p',

  SETTINGS: {
    TOS: 'https://pesis.tv/tos',
    CONTACT: 'https://pesis.tv/contact',
    FAQ: 'https://pesis.tv/faq',
  },
  DEVICE_DEFAULT_THEME: 'light',
};
