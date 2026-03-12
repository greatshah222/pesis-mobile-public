import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, useTheme } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { FlatList, StyleSheet, View } from 'react-native';

import { EVENT_TYPE, getEventTitle } from '@src/constants/action';
import { EVENT_CATEGORY } from '@src/constants/routeNames';
import { Event } from '@src/features/events/components/event';
import { CategoryTitle } from '@src/components/category-title';
import { NoEvent } from '@src/features/events/components/no-event';
import { useGetGames } from '@src/features/events/api/use-get-games';
import { useIsMobileDevice } from '@src/hooks/use-is-mobile-device';
import { SkeletonEvents } from '@src/components/skeleton/skeleton-events';
import { globalTextStyles } from '@src/utils/global-text-styles';

const createRows = (items, columns) => {
  const rows = [];

  for (let index = 0; index < items.length; index += columns) {
    rows.push(items.slice(index, index + columns));
  }

  return rows;
};

export const Events = ({
  organizationId,
  type,
  limit,
  organizationIds,
  levelId,
  useSubHeader,
  useVirtualizedList = true,
}) => {
  const navigation = useNavigation();

  const { theme } = useTheme();
  const { t } = useTranslation();
  const { isMobileDevice } = useIsMobileDevice();

  const {
    data: gamesData,
    status,

    isRefetching,
  } = useGetGames({
    organizationId,
    type,
    limit,
    organizationIds,
    levelId,
  });

  const styles = createStyles({ theme, isMobileDevice });

  const onViewAllPressHandler = () => {
    navigation.navigate(EVENT_CATEGORY, {
      type,
      organizationId,
      organizationIds,
    });
  };

  if (status === 'pending' || isRefetching) {
    return (
      <View style={styles.container}>
        <CategoryTitle
          title={getEventTitle(type)}
          onViewAllPress={onViewAllPressHandler}
          showViewAll={false}
          total={gamesData?.total}
          useSubHeader={useSubHeader}
        />
        <SkeletonEvents
          horizontal={false}
          useVirtualizedList={useVirtualizedList}
        />
      </View>
    );
  }

  const games = gamesData?.pages ?? [];
  const previewGames = limit ? games.slice(0, limit) : games;

  if (games?.length === 0 && type === EVENT_TYPE.live) return null;

  const renderEventCard = (item, key) => (
    <View key={key} style={styles.eventSeperator}>
      <Event game={item} type={type} />
    </View>
  );

  const renderEventsList = () => {
    if (useVirtualizedList) {
      return (
        <FlatList
          data={previewGames}
          numColumns={isMobileDevice ? 1 : 2}
          scrollEnabled={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) =>
            renderEventCard(item, `event-${index}`)
          }
          onEndReachedThreshold={0.5}
          ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
          ListEmptyComponent={<NoEvent />}
          showsHorizontalScrollIndicator={false}
        />
      );
    }

    if (previewGames.length === 0) {
      return <NoEvent />;
    }

    const rows = createRows(previewGames, isMobileDevice ? 1 : 2);

    return (
      <View style={styles.inlineEventsContainer}>
        {rows.map((row, rowIndex) => (
          <View
            key={`event-row-${rowIndex}`}
            style={[
              styles.inlineEventsRow,
              rowIndex > 0 && styles.rowSeparator,
            ]}
          >
            {row.map((item, itemIndex) =>
              renderEventCard(item, `event-${rowIndex}-${itemIndex}`),
            )}
            {!isMobileDevice && row.length === 1 ? (
              <View
                key={`event-spacer-${rowIndex}`}
                style={styles.eventSeperator}
              />
            ) : null}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <CategoryTitle
        title={getEventTitle(type)}
        onViewAllPress={onViewAllPressHandler}
        showViewAll={false}
        total={gamesData?.total}
        useSubHeader={useSubHeader}
      />

      {renderEventsList()}

      {games?.length > 0 && (
        <Button
          buttonStyle={{
            backgroundColor: theme.colors.brandHover,
          }}
          titleStyle={{
            color: theme.colors.black,
            ...globalTextStyles,
          }}
          radius={'sm'}
          onPress={onViewAllPressHandler}
        >
          {t('shared.viewAll')}
        </Button>
      )}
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
    inlineEventsContainer: {
      flex: 1,
    },
    inlineEventsRow: {
      flexDirection: 'row',
    },
    rowSeparator: {
      marginTop: theme.spacing.md,
    },
    eventSeperator: {
      flex: 1, // take equal space in a row
      marginHorizontal: isMobileDevice ? 0 : theme.spacing.sm, // spacing between items
    },
    itemSeparator: {
      height: theme.spacing.md,
    },
  });
