import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@rneui/themed';

import SwiperNative from 'react-native-swiper';

import { BannerItem } from '@src/features/banners/components/banner-item';
import { useGetBanners } from '@src/features/banners/api/use-get-banners';

export const Banners = ({
  organizationId,
  groupItemId,
  secret,
  resizeMode,
}) => {
  const { theme } = useTheme();
  const { data, isLoading } = useGetBanners({
    organizationId,
    groupItemId,
    secret,
  });

  if (isLoading) return null;

  const items = data?.assets;

  let curSlickSettings = {
    dotStyle: {
      backgroundColor: theme.colors.background,
    },
    activeDotColor: theme.colors.primary,
  };

  // IF ANY ERROR GO node_modules/react-native-swiper/src/index and add ? to all scrollView example scrollView?.scrollTo

  return (
    items?.length > 0 && (
      <View
        style={{
          aspectRatio: 16 / 9,
        }}
      >
        <SwiperNative {...curSlickSettings}>
          {items?.map(el => (
            <BannerItem
              key={el?.id?.toString()}
              source={
                el?.bannerImageLarge ||
                el?.bannerImageMedium ||
                el?.bannerImageSmall
              }
              pageUrl={el?.pageUrl}
              resizeMode={resizeMode}
            />
          ))}
        </SwiperNative>
      </View>
    )
  );
};
