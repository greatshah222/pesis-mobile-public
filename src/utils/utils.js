import MD5 from "spark-md5";
import CryptoJS from "crypto-js";

const getCurrentTime = () => {
  return Math.floor(new Date().getTime() / 1000).toString(16);
};

// Returns SHA-256(secret) as lowercase hex.
export const createSha256Token = secret => {
  return CryptoJS.SHA256(secret).toString(CryptoJS.enc.Hex);
};

export const createToken = (organizationId, groupItemId, key, version) => {
  const currentTime = getCurrentTime();
  const signature = MD5.hash(
    `${organizationId}:${groupItemId}:${currentTime}:${key}`,
  );

  let x = version ? version : "05";

  return x + currentTime + signature;
};

// TOKEN CREATOR FOR ASSETS
export const createAssetIdToken = (
  organizationId,
  assetId,
  languageId,
  key,
) => {
  const currentTime = getCurrentTime();
  let signature;

  if (!languageId) {
    signature = MD5.hash(`${organizationId}:${assetId}:${currentTime}:${key}`);
  } else {
    signature = MD5.hash(
      `${organizationId}:${assetId}:${languageId}:${currentTime}:${key}`,
    );
  }

  return "03" + currentTime + signature;
};

// GroupItemId creates string from category id:s, separated with comma and returns it to main program
export const createGroupItemId = (categories, exclude) => {
  let groupItemId = "";

  // Add id:s to string, separating with comma. On last item, dont add comma.
  for (let i = 0; i < categories.length; i++) {
    if (exclude && !exclude.includes(categories[i].id)) {
      if (i === categories.length - 1) {
        groupItemId += `${categories[i].id}`;
      } else {
        groupItemId += `${categories[i].id},`;
      }
    } else if (!exclude) {
      if (i === categories.length - 1) {
        groupItemId += `${categories[i].id}`;
      } else {
        groupItemId += `${categories[i].id},`;
      }
    }
  }

  return groupItemId;
};

export const convertDuration = dur => {
  const dS = Number(dur);

  const h = Math.floor(dS / 3600);
  const m = Math.floor((dS % 3600) / 60);
  const s = Math.floor((dS % 3600) % 60);

  let ret = "";

  if (dS <= 0) {
    return "0 s";
  }
  if (h > 0) {
    ret += `${h} h `;
  }
  if (m > 0) {
    ret += `${m} m `;
  }
  if (s > 0) {
    ret += `${s} s `;
  }

  return ret;
};

export const createAccountToken = (
  userId,
  organizationId,
  key,
  firstName,
  lastName,
  phoneNumber,
  countryId,
  regionId,
  cityName,
  postalCode,
  eMail,
) => {
  const currentTime = getCurrentTime();

  const signature = MD5.hash(
    `${organizationId}:${userId}:${firstName}:${lastName}:${countryId}:${regionId}:${postalCode}:${cityName}:${phoneNumber}:${currentTime}:${key}`,
  );

  return "01" + currentTime + signature;
};

export const isUserAccessedForAsset = item => {
  if (item.accessInfo?.access === 1) {
    // If user has access to product, push to playVideo route
    return true;
  } else if (item.accessInfo?.products) {
    if (item.accessInfo?.products?.length === 0) {
      // If there's no products (doesnt require payment) for asset, push to playVideo route
      return true;
    } else {
      // If there's product available, but user doesnt have access, push to packages route
      return false;
    }
  }
};
