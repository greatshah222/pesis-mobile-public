import { useTheme } from '@rneui/themed';
import React, { useCallback, useState } from 'react';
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

import {
  ALL_QUERY_KEY,
  DEFAULT_LIMIT,
  EVENT_TYPE,
  HOME_SECTION_KEY,
  NAVIGATION_HEADER_HEIGHT,
} from '@src/constants/action';

import { Loading } from '@src/components/loading';
import { ORGANIZATION_CONFIG } from '@src/organization-config';
import { Events } from '@src/features/events/components/events';
import { Banners } from '@src/features/banners/components/Banners';
import { useGetLeague } from '@src/features/leagues/api/use-get-league';
import { NavigationHeader } from '@src/navigations/components/NavigationHeader';

const EVENTS_SECTIONS = [
  { key: HOME_SECTION_KEY.BANNER, type: HOME_SECTION_KEY.BANNER },
  { key: 'live', type: EVENT_TYPE.live },
  { key: 'upcoming', type: EVENT_TYPE.upcoming },
  { key: 'past', type: EVENT_TYPE.past },
];

export const LeaguePage = ({
  organizationId = ORGANIZATION_CONFIG.organizationId,
  secret = ORGANIZATION_CONFIG.key,
  leagueId,
  bannerGroupItemId,
}) => {
  const { theme } = useTheme();
  const { top } = useSafeAreaInsets();
  const styles = createStyles({ theme, top });

  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);

  const { data, isLoading } = useGetLeague({
    leagueId,
    organizationId,
  });

  const resolvedBannerGroupItemId = Number(
    bannerGroupItemId || data?.bannerGroupItemId,
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEY.GET_LEAGUE] }),
        queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEY.GET_GAMES] }),
        queryClient.invalidateQueries({
          queryKey: [ALL_QUERY_KEY.GET_BANNERS],
        }),
      ]);
    } finally {
      setRefreshing(false);
    }
  }, [queryClient]);

  if (isLoading) {
    return <Loading />;
  }

  const renderItem = ({ item }) => {
    if (
      item.type === EVENT_TYPE.live ||
      item.type === EVENT_TYPE.upcoming ||
      item.type === EVENT_TYPE.past
    ) {
      return (
        <View className="app-container">
          <Events
            key={item.key}
            type={item.type}
            limit={DEFAULT_LIMIT}
            organizationIds={data?.allOrganizationIdsString}
            useVirtualizedList={false}
          />
        </View>
      );
    }

    if (item.type === HOME_SECTION_KEY.BANNER) {
      return (
        <Banners
          organizationId={organizationId}
          secret={secret}
          groupItemId={resolvedBannerGroupItemId}
          resizeMode="contain"
        />
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <NavigationHeader onPress={() => {}} />
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            progressViewOffset={NAVIGATION_HEADER_HEIGHT + top}
          />
        }
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {EVENTS_SECTIONS.map((item, index) => (
          <React.Fragment key={`${item.key}-${index}`}>
            {index > 0 ? <View style={styles.itemSeparator} /> : null}
            {renderItem({ item })}
          </React.Fragment>
        ))}
      </ScrollView>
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
      paddingBottom: theme.spacing.xl,
    },
    itemSeparator: {
      height: theme.spacing.md,
    },
  });
