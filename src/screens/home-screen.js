import { useTheme } from '@rneui/themed';
import React, { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {
  FlatList,
  Platform,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

import { AppConfig } from '@src/config';
import { Events } from '@src/features/events/components/events';
import { Mode1 } from '@src/features/vod/components/modes/mode1';
import { Banners } from '@src/features/banners/components/Banners';
import { NavigationHeader } from '@src/navigations/components/NavigationHeader';
import {
  ASSET_IMAGE_TYPE,
  DEFAULT_LIMIT,
  EVENT_TYPE,
  IMAGE_SIZE,
  NAVIGATION_HEADER_HEIGHT,
} from '@src/constants/action';
import { CategoryTitle } from '@src/components/category-title';

const EVENTS_SECTIONS = [
  { key: 'banner', type: 'banner' },
  { key: 'live', type: EVENT_TYPE.live },
  { key: 'upcoming', type: EVENT_TYPE.upcoming },
  { key: 'past', type: EVENT_TYPE.past },

  // {key: "assets", type: "assets"},
];

export const HomeScreen = () => {
  const { theme } = useTheme();
  const { top } = useSafeAreaInsets();

  const styles = createStyles({ theme, top });

  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    queryClient.invalidateQueries({ queryKey: ['get-games'] });
    queryClient.invalidateQueries({ queryKey: ['get-banners'] });

    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, [queryClient]);

  const renderItem = ({ item }) => {
    if (
      item.type === EVENT_TYPE.live ||
      item.type === EVENT_TYPE.upcoming ||
      item.type === EVENT_TYPE.past
    ) {
      return (
        <View className="app-container">
          {item?.showHeader && item?.header ? (
            <CategoryTitle title={item?.header} showViewAll={false} />
          ) : null}
          <Events
            key={item.key}
            organizationId={
              item?.organizationId || AppConfig.organization.organizationId
            }
            type={item.type}
            limit={DEFAULT_LIMIT}
            levelId={item?.levelId}
            useSubHeader={!!item?.useSubHeader}
          />
        </View>
      );
    }

    if (item.type === 'banner') {
      return <Banners />;
    }

    if (item.type === 'assets') {
      return (
        <View className="app-container">
          <Mode1
            organizationId={AppConfig.organization.organizationId}
            secret={AppConfig.organization.key}
            groupItemId={182611912}
            size={IMAGE_SIZE.LARGE}
            type={ASSET_IMAGE_TYPE.ASSET_THUMBNAIL}
            showViewAll={false}
          />
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <NavigationHeader onPress={() => console.log('Menu pressed')} />
      <FlatList
        data={EVENTS_SECTIONS}
        keyExtractor={(item, index) => `${item.key}-${index}`}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={
              Platform.OS === 'ios' ? theme.colors.foreground : undefined
            } // iOS
            colors={
              Platform.OS === 'android' ? [theme.colors.foreground] : undefined
            } // Android
            progressViewOffset={NAVIGATION_HEADER_HEIGHT + top}
          />
        }
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        ItemSeparatorComponent={<View className="my-2" />}
      />
    </SafeAreaView>
  );
};

const createStyles = ({ theme, top }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    contentContainer: {
      backgroundColor: theme.colors.background,
      paddingTop: NAVIGATION_HEADER_HEIGHT + top,
    },
  });
