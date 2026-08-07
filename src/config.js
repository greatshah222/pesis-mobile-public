export const AppConfig = {
  BASE_URL: 'https://api.icareus.com/api',
  BASE_URL_MY: 'https://api.icareus.com/api/admin',
  DEVICE_ID_URL: `https://audience.icareus.com/api`,
  BASE_URL_AUDIENCE: `https://audience.icareus.com/pixel/vod`,
  BASE_URL_AUDIENCE_EVENT: `https://audience.icareus.com/pixel/event`,

  BASE_URL_CDN_SUITE_CACHE:
    process.env.NEXT_PUBLIC_ENV === 'development'
      ? 'https://suiterc.icareus.com'
      : 'https://d15n7gkgywbuz.cloudfront.net',

  BASE_URL_CDN: 'https://dvcf59enpgt5y.cloudfront.net/api',

  // Platform-level secret for signing getOrganizationV2's HS256 JWT.
  // Fixed across all organization flavors (salibandy/pesis/matsi) — not per-org.
  ORGANIZATION_V2_HS256_SECRET:
    '7efd96ae2717e883a12f3a5a7d7cd840a204c5f4b8aa5e2c5af085e45aec597d',

  provider: 'ICAREUS',

  VODAnalyticsHeartbeat: 60000, // 1 minute
  VODAnalyticsWatchingHeartbeat: 60000, // 50 seconds,
  ChannelAnalyticsHeartbeat: 60000, // 1 minute,
};
