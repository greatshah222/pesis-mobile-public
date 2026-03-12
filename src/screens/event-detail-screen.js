import { useSelector } from 'react-redux';
import { useTheme } from '@rneui/themed';
import React, { useCallback, useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';

import { useGetGame } from '@src/features/events/api/use-get-game';
import { SingleEvent } from '@src/features/events/components/single-event';
import { useGetEventAccess } from '@src/features/events/api/use-get-event-access';
import { SkeletonSingleEvent } from '@src/components/skeleton/skeleton-single-event';
import { useGetOrganization } from '@src/features/organization/api/use-get-organization';
import { NoEvent } from '@src/features/events/components/no-event';
import { ALL_QUERY_KEY } from '@src/constants/action';

export const EventDetailScreen = () => {
  const { params } = useRoute();
  const { theme } = useTheme();
  const { user } = useSelector(state => state.auth);

  const queryClient = useQueryClient();
  const styles = createStyles({ theme });

  const { eventId, organizationId } = params;
  const [refreshing, setRefreshing] = useState(false);

  const { isLoading, data } = useGetGame({
    organizationId,
    eventId,
  });

  const { data: dataOrganization, isLoading: isLoadingOrganization } =
    useGetOrganization();

  const { isLoading: isEventAccessLoading, data: eventAccessData } =
    useGetEventAccess({
      organizationId,
      eventId,
    });

  const game = data?.game;

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: [
            ALL_QUERY_KEY.GET_GAME,
            { organizationId: organizationId * 1, eventId: eventId * 1 },
          ],
          exact: true,
        }),
        queryClient.invalidateQueries({
          queryKey: [
            ALL_QUERY_KEY.GET_EVENT_ACCESS,
            {
              organizationId: organizationId * 1,
              eventId: eventId * 1,

              userId: user?.user_id * 1,
              email: user?.user_email,
              userToken: user?.user_token,
            },
          ],
          exact: true,
        }),
      ]);
    } finally {
      setRefreshing(false);
    }
  }, [
    queryClient,
    organizationId,
    eventId,
    user?.user_id,
    user?.user_email,
    user?.user_token,
  ]);

  if (isLoading || isEventAccessLoading || isLoadingOrganization) {
    return <SkeletonSingleEvent />;
  }

  if (!game) {
    return <NoEvent />;
  }

  const currentOrganization =
    dataOrganization?.organization?.subOrganizations?.find(
      el => el?.organizationId * 1 === game?.organizationId * 1,
    );

  game.currentOrganization = currentOrganization;

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.foreground}
          />
        }
      >
        <SingleEvent game={game} eventAccessData={eventAccessData} />
      </ScrollView>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    scrollViewContainer: {
      paddingBottom: 100,
      backgroundColor: theme.colors.background,
    },
    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
      position: 'relative', // Make sure this container is relative for absolute children
    },
  });
