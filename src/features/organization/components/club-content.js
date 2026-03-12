import { useTheme } from '@rneui/themed';
import React, { useCallback, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { Loading } from '@src/components/loading';
import { Events } from '@src/features/events/components/events';
import { CategoryTitle } from '@src/components/category-title';
import { Banners } from '@src/features/banners/components/Banners';
import { BannerClub } from '@src/features/banners/components/banner-club';
import { NavigationHeader } from '@src/navigations/components/NavigationHeader';
import { useGetOrganization } from '@src/features/organization/api/use-get-organization';

import {
  ALL_QUERY_KEY,
  DEFAULT_LIMIT,
  EVENT_TYPE,
  HOME_SECTION_KEY,
  NAVIGATION_HEADER_HEIGHT,
} from '@src/constants/action';

const EVENTS_SECTIONS = [
  { key: HOME_SECTION_KEY.BANNER, type: HOME_SECTION_KEY.BANNER },
  { key: 'live', type: EVENT_TYPE.live },
  { key: 'upcoming', type: EVENT_TYPE.upcoming },
  { key: 'past', type: EVENT_TYPE.past },
];

export const ClubContent = ({
  organizationId,
  bannerGroupItemId,
  showHeader = false,
}) => {
  const { theme } = useTheme();
  const { top } = useSafeAreaInsets();
  const styles = createStyles({ theme, top, showHeader });

  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);

  const hasApiBanner = Boolean(bannerGroupItemId);

  const { data: organizationData, isLoading } = useGetOrganization();

  const currentClub = useMemo(
    () =>
      organizationData?.organization?.subOrganizations?.find(
        item => item?.organizationId * 1 === organizationId * 1,
      ),
    [organizationData?.organization?.subOrganizations, organizationId],
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEY.GET_GAMES] }),
        queryClient.invalidateQueries({
          queryKey: [ALL_QUERY_KEY.GET_BANNERS],
        }),
      ]);
    } finally {
      setRefreshing(false);
    }
  }, [queryClient]);

  const renderItem = useCallback(
    ({ item }) => {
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
              organizationId={organizationId}
              type={item.type}
              limit={DEFAULT_LIMIT}
              levelId={item?.levelId}
              useSubHeader={!!item?.useSubHeader}
              useVirtualizedList={false}
            />
          </View>
        );
      }

      if (item.type === HOME_SECTION_KEY.BANNER) {
        if (hasApiBanner) {
          return (
            <Banners
              organizationId={organizationId}
              secret={currentClub?.secret}
              groupItemId={bannerGroupItemId}
            />
          );
        }

        return (
          <BannerClub organizationId={organizationId} showHeader={showHeader} />
        );
      }

      return null;
    },
    [
      bannerGroupItemId,
      hasApiBanner,
      organizationId,
      currentClub?.secret,
      showHeader,
    ],
  );

  if (isLoading) {
    return <Loading />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      {showHeader ? <NavigationHeader /> : null}
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            progressViewOffset={
              showHeader ? NAVIGATION_HEADER_HEIGHT + top : undefined
            }
          />
        }
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {EVENTS_SECTIONS.map((item, index) => (
          <React.Fragment key={item.key}>
            {index > 0 ? <View style={styles.itemSeparator} /> : null}
            {renderItem({ item })}
          </React.Fragment>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = ({ theme, top, showHeader }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    contentContainer: {
      backgroundColor: theme.colors.background,
      paddingTop: showHeader ? NAVIGATION_HEADER_HEIGHT + top : 0,
      paddingBottom: theme.spacing.xl,
    },
    itemSeparator: {
      height: theme.spacing.md,
    },
  });
