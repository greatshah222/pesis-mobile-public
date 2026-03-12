import React, { useCallback, useLayoutEffect, useState } from 'react';

import { useTheme } from '@rneui/themed';
import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

import { Event } from '@src/features/events/components/event';
import { NoEvent } from '@src/features/events/components/no-event';
import { useIsMobileDevice } from '@src/hooks/use-is-mobile-device';
import { useGetGames } from '@src/features/events/api/use-get-games';
import { ALL_QUERY_KEY, getEventTitle } from '@src/constants/action';
import { SkeletonEvents } from '@src/components/skeleton/skeleton-events';

export const EventCategoriesScreen = () => {
  const { params } = useRoute();
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { isMobileDevice } = useIsMobileDevice();

  const navigation = useNavigation();

  const { type, organizationId, organizationIds } = params;

  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);

  const styles = createStyles({ theme, isMobileDevice });

  const {
    data: gamesData,
    status,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    isRefetching,
  } = useGetGames({
    organizationId,
    type,
    organizationIds,
  });

  const handleEndReached = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  useLayoutEffect(() => {
    const baseTitle = t(getEventTitle(type));
    const titleWithTotal =
      gamesData?.total > 0 ? `${baseTitle} (${gamesData?.total})` : baseTitle;

    navigation.setOptions({
      title: titleWithTotal,
    });
  }, [navigation, type, t, gamesData?.total]);
  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEY.GET_GAMES] }),
      ]);
    } finally {
      setRefreshing(false);
    }
  }, [queryClient]);

  if (status === 'pending' || isRefetching) {
    return (
      <View className="app-container pt-4" style={styles.container}>
        <View style={styles.container}>
          <SkeletonEvents horizontal={false} />
        </View>
      </View>
    );
  }

  const games = gamesData?.pages;

  return (
    <View className="app-container" style={styles.container}>
      <View style={styles.container}>
        <FlatList
          data={games}
          numColumns={isMobileDevice ? 1 : 2}
          keyExtractor={(item, index) =>
            item.id?.toString() || index.toString()
          }
          renderItem={({ item }) => (
            <View style={styles.eventSeperator}>
              <Event game={item} type={type} />
            </View>
          )}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? <ActivityIndicator size="small" /> : null
          }
          ListEmptyComponent={<NoEvent />}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.foreground}
            />
          }
        />
      </View>
    </View>
  );
};

const createStyles = ({ theme, isMobileDevice }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    contentContainer: {
      justifyContent: 'center',
    },

    eventSeperator: {
      // marginHorizontal: isMobileDevice ? 0 : theme.spacing.md,
      // marginVertical: isMobileDevice ? theme.spacing.md : theme.spacing.md,
      // width: isMobileDevice ? '100%' : '45%', // adjust width dynamically

      flex: 1, // take equal space in a row
      marginHorizontal: theme.spacing.sm, // spacing between items
      marginVertical: theme.spacing.md,
    },
  });
