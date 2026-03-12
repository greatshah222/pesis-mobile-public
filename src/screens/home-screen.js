import { useTheme } from '@rneui/themed';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';
import React, { useCallback, useEffect, useState } from 'react';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {
  Alert,
  RefreshControl,
  SectionList,
  StyleSheet,
  View,
} from 'react-native';

import { Events } from '@src/features/events/components/events';
import { CategoryTitle } from '@src/components/category-title';
import { logout } from '@src/store/redux/features/auth/authSlice';
import { Banners } from '@src/features/banners/components/Banners';
import { NavigationHeader } from '@src/navigations/components/NavigationHeader';
import { useGetUserProfile } from '@src/features/subscriptions/api/use-get-user-profile';

import {
  ALL_QUERY_KEY,
  DEFAULT_LIMIT,
  EVENT_TYPE,
  HOME_SECTION_KEY,
  NAVIGATION_HEADER_HEIGHT,
} from '@src/constants/action';
import {
  HOME_SCREEN_EVENT_SECTIONS,
  ORGANIZATION_CONFIG,
} from '@src/organization-config';

export const HomeScreen = () => {
  const { theme } = useTheme();
  const { top } = useSafeAreaInsets();

  const dispatch = useDispatch();
  const { t } = useTranslation();

  const styles = createStyles({ theme, top });

  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);

  const { data: userData, isRefetching, isFetching } = useGetUserProfile();

  const sections = HOME_SCREEN_EVENT_SECTIONS.map(section => ({
    key: section.key,
    data: [section],
  }));

  useEffect(() => {
    if (userData?.status === 'error') {
      dispatch(logout());
      Alert.alert(t('homeScreen.sessionExpired'), t('homeScreen.loginAgain'));
    }
  }, [userData, isFetching, isRefetching, dispatch, t]);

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

  const renderItem = useCallback(({ item }) => {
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
            organizationId={
              item?.organizationId || ORGANIZATION_CONFIG.organizationId
            }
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
      return (
        <Banners
          organizationId={item?.organizationId}
          secret={item?.secret}
          groupItemId={item?.groupItemId}
        />
      );
    }

    return null;
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <NavigationHeader onPress={() => {}} />
      <SectionList
        sections={sections}
        keyExtractor={item => item.key}
        renderItem={renderItem}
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
        stickySectionHeadersEnabled={false}
        SectionSeparatorComponent={() => <View style={styles.itemSeparator} />}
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
      paddingBottom: theme.spacing.xl,
    },
    itemSeparator: {
      height: theme.spacing.md,
    },
  });
