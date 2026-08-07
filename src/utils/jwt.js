import CryptoJS from 'crypto-js';

const base64url = wordArray =>
  CryptoJS.enc.Base64.stringify(wordArray)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/[=]+$/, '');

// Manual HS256 JWT construction — react-native has no Node `crypto` polyfill,
// so `jsonwebtoken` (which requires it) can't be used here.
export const createHS256Jwt = ({ payload, secret, expiresInSeconds = 300 }) => {
  const nowInSeconds = Math.floor(Date.now() / 1000);

  const header = { alg: 'HS256', typ: 'JWT' };
  const fullPayload = {
    ...payload,
    iat: nowInSeconds,
    exp: nowInSeconds + expiresInSeconds,
  };

  const encodedHeader = base64url(
    CryptoJS.enc.Utf8.parse(JSON.stringify(header)),
  );
  const encodedPayload = base64url(
    CryptoJS.enc.Utf8.parse(JSON.stringify(fullPayload)),
  );

  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const signature = base64url(CryptoJS.HmacSHA256(signingInput, secret));

  return `${signingInput}.${signature}`;
};
