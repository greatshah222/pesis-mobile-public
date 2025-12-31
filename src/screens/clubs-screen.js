import { StyleSheet, View, FlatList, RefreshControl } from 'react-native';
import React, {
  useLayoutEffect,
  useState,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import { useTranslation } from 'react-i18next';

import { Avatar, ListItem, useTheme } from '@rneui/themed';

import { useQueryClient } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/native';

import { CLUB } from '@src/constants/routeNames';

import { createListStyles } from '@src/components/list-item/styles';
import { SkeletonClubs } from '@src/components/skeleton/skeleton-clubs';
import { useGetOrganization } from '@src/features/organization/api/use-get-organization';

export const ClubsScreen = () => {
  const { data, isLoading, isRefetching } = useGetOrganization();

  const { theme } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const styles = useMemo(() => createStyles({ theme }), [theme]);
  const listStyles = createListStyles({ theme, ITEM_HEIGHT: 70 });

  const [searchText, setSearchText] = useState('');
  const debounceTimer = useRef(null);

  const [refreshing, setRefreshing] = useState(false);

  const queryClient = useQueryClient();

  const handleDebouncedSearch = useCallback(text => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      setSearchText(text);
    }, 300); // 300ms debounce
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerSearchBarOptions: {
        placeholder: t('clubsScreen.searchClubs'),
        cancelButtonText: t('shared.cancel'), // ✅ Custom cancel button label

        onChangeText: event => {
          const text = event.nativeEvent.text;
          handleDebouncedSearch(text);
        },
        onCancelButtonPress: () => {
          if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
          }
          setSearchText('');
        },
      },
    });
  }, [navigation, handleDebouncedSearch, t]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    queryClient.invalidateQueries({ queryKey: ['get-clubs'] });

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, [queryClient]);

  if (isLoading || isRefetching) {
    return (
      <View style={[styles.container]}>
        <SkeletonClubs itemCount={10} />
      </View>
    );
  }

  const clubs = data?.organization?.subOrganizations ?? [];

  const filteredClubs = clubs.filter(club =>
    club.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <View style={styles.container} className="app-container">
      <FlatList
        data={filteredClubs}
        keyExtractor={item => item.organizationId.toString()}
        renderItem={({ item }) => (
          <ListItem
            bottomDivider
            containerStyle={listStyles.secondaryContainer}
            onPress={() => {
              navigation.navigate(CLUB, {
                club: item,
              });
            }}
          >
            <Avatar
              source={item.logoUrl ? { uri: item.logoUrl } : undefined}
              rounded
              size="medium"
              title={!item?.logoUrl ? item?.name?.slice(0, 2) : undefined}
              containerStyle={{
                backgroundColor: !item?.logoUrl ? theme.colors.grey : undefined,
              }}
              titleStyle={listStyles.avatarTitle}
            />
            <ListItem.Content>
              <ListItem.Title style={listStyles.listItemTitle}>
                {item?.name}
              </ListItem.Title>
            </ListItem.Content>
            <ListItem.Chevron />
          </ListItem>
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.foreground}
          />
        }
      />
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
  });

{
  /* <SearchBar
        placeholder="Search for any club..."
        onChangeText={updateSearch}
        value={search}
        clearIcon={<Icon name="close" />}
        lightTheme
        platform="ios"
        searchIcon={<Icon name="search" />}
        placeholderTextColor={theme.colors.foreground}
        inputStyle={{
          color: theme.colors.foreground,
        }}
      /> */
}
