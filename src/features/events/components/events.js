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

export const Events = ({
  organizationId,
  type,
  limit,
  levelId,
  useSubHeader,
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
    levelId,
  });

  const styles = createStyles({ theme, isMobileDevice });

  if (status === 'pending' || isRefetching) {
    return (
      <View style={styles.container}>
        <CategoryTitle
          title={getEventTitle(type)}
          onViewAllPress={onViewAllPressHandler}
          showViewAll={false}
          useSubHeader={useSubHeader}
        />
        <SkeletonEvents horizontal={false} />
      </View>
    );
  }

  const games = gamesData?.pages;

  const onViewAllPressHandler = () => {
    navigation.navigate(EVENT_CATEGORY, {
      type,
      organizationId,
    });
  };

  if (games?.length === 0 && type === EVENT_TYPE.live) return null;

  return (
    <View style={styles.container}>
      <CategoryTitle
        title={getEventTitle(type)}
        onViewAllPress={onViewAllPressHandler}
        showViewAll={false}
        total={gamesData?.total}
        useSubHeader={useSubHeader}
      />

      <FlatList
        data={limit ? games?.slice(-limit) : games}
        numColumns={isMobileDevice ? 1 : 2}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item }) => (
          <View style={styles.eventSeperator}>
            <Event game={item} type={type} />
          </View>
        )}
        onEndReachedThreshold={0.5}
        ItemSeparatorComponent={<View className="mx-2" />}
        ListEmptyComponent={<NoEvent />}
        showsHorizontalScrollIndicator={false}
      />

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
    eventSeperator: {
      flex: 1, // take equal space in a row
      marginHorizontal: isMobileDevice ? 0 : theme.spacing.sm, // spacing between items
    },
  });
