export const AppConfig = {
  BASE_URL: 'https://api.icareus.com/api',
  BASE_URL_MY: 'https://api.icareus.com/api',
  DEVICE_ID_URL: `https://audience.icareus.com/api`,
  BASE_URL_AUDIENCE: `https://audience.icareus.com/pixel/vod`,
  BASE_URL_AUDIENCE_EVENT: `https://audience.icareus.com/pixel/event`,

  BASE_URL_CDN_SUITE_CACHE:
    process.env.NEXT_PUBLIC_ENV === 'development'
      ? 'https://suiterc.icareus.com'
      : 'https://d15n7gkgywbuz.cloudfront.net',

  BASE_URL_CDN: 'https://dvcf59enpgt5y.cloudfront.net/api',

  provider: 'ICAREUS',

  VODAnalyticsHeartbeat: 60000, // 1 minute
  VODAnalyticsWatchingHeartbeat: 60000, // 50 seconds,
  ChannelAnalyticsHeartbeat: 60000, // 1 minute,
};
