import React from 'react';
import { useTranslation } from 'react-i18next';
import { Icon, useTheme } from '@rneui/themed';
import { material } from 'react-native-typography';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Event } from '@src/features/events/components/event';
import { findEventType } from '@src/utils/findEventType';

const getSearchItemKey = item => {
  const primaryId = item?.eventId ?? item?.id;

  if (primaryId != null) {
    return String(primaryId);
  }

  return [
    item?.organizationId,
    item?.startTimePublic || item?.startTime,
    item?.homeTeamId || item?.homeTeamName || item?.homeClubName,
    item?.awayTeamId || item?.awayTeamName || item?.awayClubName,
  ]
    .filter(Boolean)
    .join(':');
};

export const SearchItems = ({ games = [], search = '', isPending }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const styles = createStyles({ theme });
  const trimmedSearch = search.trim();

  let emptyState = null;

  if (trimmedSearch.length === 0) {
    emptyState = {
      iconName: 'search',
      iconType: 'feather',
      message: t('searchScreen.searchPlaceholder'),
    };
  } else if (trimmedSearch.length < 3) {
    emptyState = {
      iconName: 'keyboard',
      iconType: 'material-community',
      message: t('searchScreen.typeAtLeast3Chars'),
    };
  } else if (isPending && games.length === 0) {
    emptyState = {
      iconName: 'loader',
      iconType: 'feather',
      message: t('shared.loading', { defaultValue: 'Loading...' }),
    };
  } else if (games.length === 0) {
    emptyState = {
      iconName: 'search-off',
      iconType: 'material',
      message: t('searchScreen.noResultsFound'),
    };
  }

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContentContainer}
    >
      {emptyState ? (
        <View style={[styles.container, styles.emptyContentContainer]}>
          <View style={styles.textContainer}>
            <Icon
              name={emptyState.iconName}
              type={emptyState.iconType}
              size={50}
              color={theme.colors.grey}
            />
            <Text style={styles.text}>{emptyState.message}</Text>
          </View>
        </View>
      ) : (
        (games || []).map(item => (
          <Event
            key={getSearchItemKey(item)}
            game={item}
            type={findEventType(item)}
          />
        ))
      )}
    </ScrollView>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.xl,
    },
    emptyContentContainer: {
      flex: 1,
      paddingBottom: 120,
    },
    listContentContainer: {
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.xl,
    },
    textContainer: {
      gap: theme.spacing.lg,
      alignItems: 'center',
    },
    text: {
      ...material.headline,
      color: theme.colors.grey,
      textAlign: 'center',
    },
  });
