import {Dimensions} from "react-native";
import {ASSET_IMAGE_TYPE, IMAGE_SIZE} from "@src/constants/action/index";

export const PosterHorizontalMargin = 4;
const windowWidth = Dimensions.get("window").width;

const calculateHeight = (width, aspectRatio) => width * aspectRatio;
const calculateImageSize = (width, aspectRatio) => ({
  width,
  height: calculateHeight(width, aspectRatio),
});

export const ImageSizes = {
  TopSlider: calculateImageSize(windowWidth, 576 / 1440),
  Banner: {width: windowWidth},

  [ASSET_IMAGE_TYPE.ASSET_COVER]: {
    [IMAGE_SIZE.LARGE]: {width: 120, height: 180},
    [IMAGE_SIZE.MEDIUM]: {width: 100, height: 150},
    [IMAGE_SIZE.SMALL]: {width: 60, height: 90},
    FOUR_COL: {
      width: windowWidth / 4 - (PosterHorizontalMargin + 2) * 2,
      height: (windowWidth / 4 - (PosterHorizontalMargin + 2) * 2) * 1.5,
    },
  },

  [ASSET_IMAGE_TYPE.ASSET_THUMBNAIL]: {
    [IMAGE_SIZE.LARGE]: {width: 200, height: 113},
    [IMAGE_SIZE.SEMI_MEDIUM]: {width: 140, height: 80},
    [IMAGE_SIZE.MEDIUM]: {width: 160, height: 100},
    [IMAGE_SIZE.SMALL]: {width: 128, height: 72},
  },
  HeaderPoster: {width: windowWidth, height: 358},
  AssetBanner: calculateImageSize(windowWidth, 9 / 16),
  SeriesEpisode: {width: 130, height: 77},
  Show: {width: 130, height: 196},
  CategorySquare: {width: 120, height: 120},
  AgeRating: {width: 40, height: 40},
  EpisodeAgeRating: {width: 22, height: 22},
  ChannelLogo: {width: 56, height: 56},
};

export const coverSizes = {
  [IMAGE_SIZE.SMALL]: ImageSizes.AssetCover.SMALL,
  [IMAGE_SIZE.MEDIUM]: ImageSizes.AssetCover.MEDIUM,
  [IMAGE_SIZE.LARGE]: ImageSizes.AssetCover.LARGE,
  "4-col": ImageSizes.AssetCover.FOUR_COL,
  [IMAGE_SIZE.POSTER]: ImageSizes.HeaderPoster,
  [IMAGE_SIZE.BANNER]: ImageSizes.AssetBanner,
};

export const thumbnailSizes = {
  [IMAGE_SIZE.SMALL]: ImageSizes.AssetThumbnail.SMALL,
  [IMAGE_SIZE.MEDIUM]: ImageSizes.AssetThumbnail.MEDIUM,
  [IMAGE_SIZE.LARGE]: ImageSizes.AssetThumbnail.LARGE,
  [IMAGE_SIZE.SEMI_MEDIUM]: ImageSizes.AssetThumbnail.SEMI_MEDIUM,
};

export const getAssetCoverUrl = asset => {
  if (asset.coverImageMedium !== "") {
    return asset.coverImageMedium;
  }
  if (asset.coverImageLarge !== "") {
    return asset.coverImageLarge;
  }
  if (asset.coverImageSmall !== "") {
    return asset.coverImageSmall;
  }
  if (asset.isSerie && asset.serie && asset.serie.coverImageMedium !== "") {
    return asset.serie.coverImageMedium;
  }
  if (asset.thumbnailMedium !== "") {
    return asset.thumbnailMedium;
  }
  if (asset.bannerImageMedium !== "") {
    return asset.bannerImageMedium;
  }

  return "";
};

export const getAssetThumbnailUrl = asset => {
  if (asset.thumbnailMedium !== "") {
    return asset.thumbnailMedium;
  }
  if (asset.thumbnailLarge !== "") {
    return asset.thumbnailLarge;
  }
  if (asset.thumbnailSmall !== "") {
    return asset.thumbnailSmall;
  }
  if (asset.isSerie && asset.serie && asset.serie.thumbnailMedium !== "") {
    return asset.serie.thumbnailMedium;
  }
  if (asset.bannerImageMedium !== "") {
    return asset.bannerImageMedium;
  }

  return "";
};

export const getImageUrl = ({asset, type}) => {
  if (type === ASSET_IMAGE_TYPE.ASSET_THUMBNAIL) {
    return getAssetThumbnailUrl(asset);
  }

  if (type === ASSET_IMAGE_TYPE.ASSET_COVER) {
    return getAssetCoverUrl(asset);
  }
};
