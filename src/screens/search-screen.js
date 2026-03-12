import React, { useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '@rneui/themed';
import { StyleSheet, View } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { useIsMobileDevice } from '@src/hooks/use-is-mobile-device';
import { useDebouncedValue } from '@src/hooks/use-debounced-value';
import { SearchItems } from '@src/features/search/components/search-items';
import { useSearchGames } from '@src/features/search/api/use-search-games';
import { NavigationHeader } from '@src/navigations/components/NavigationHeader';
import { EVENT_TYPE, NAVIGATION_HEADER_HEIGHT } from '@src/constants/action';
import { SearchBarClient } from '@src/features/search/components/search-bar-client';

export const SearchScreen = () => {
  const { theme } = useTheme();
  const { top } = useSafeAreaInsets();
  const { isMobileDevice } = useIsMobileDevice();

  const [search, setSearch] = useState('');
  const [games, setGames] = useState([]);
  const [order, setOrder] = useState('desc');
  const [gameType, setGameType] = useState(EVENT_TYPE.all);
  const [isSearching, setIsSearching] = useState(false);

  const { mutateAsync } = useSearchGames();
  const controllerRef = useRef(null);
  const requestIdRef = useRef(0);
  const trimmedSearch = search.trim();
  const debouncedSearch = useDebouncedValue(trimmedSearch, 500);

  useEffect(() => {
    if (trimmedSearch === debouncedSearch) {
      return;
    }

    requestIdRef.current += 1;
    controllerRef.current?.abort();
    controllerRef.current = null;
    setIsSearching(false);

    if (trimmedSearch.length < 3) {
      setGames([]);
    }
  }, [debouncedSearch, trimmedSearch]);

  useEffect(() => {
    if (trimmedSearch !== debouncedSearch) {
      return;
    }

    if (debouncedSearch.length < 3) {
      requestIdRef.current += 1;
      controllerRef.current?.abort();
      controllerRef.current = null;
      setIsSearching(false);
      setGames([]);
      return;
    }

    controllerRef.current?.abort();

    const controller = new AbortController();
    const requestId = requestIdRef.current + 1;

    requestIdRef.current = requestId;
    controllerRef.current = controller;
    setIsSearching(true);

    const runSearch = async () => {
      try {
        const response = await mutateAsync({
          keyword: debouncedSearch,
          order,
          type: gameType,
          signal: controller.signal,
        });

        if (requestId !== requestIdRef.current) {
          return;
        }

        setGames(response?.games || []);
      } catch (error) {
        if (requestId !== requestIdRef.current) {
          return;
        }

        if (axios.isCancel(error) || error?.code === 'ERR_CANCELED') {
          return;
        }

        setGames([]);
      } finally {
        if (requestId !== requestIdRef.current) {
          return;
        }

        controllerRef.current = null;
        setIsSearching(false);
      }
    };

    runSearch();

    return () => {
      controller.abort();
    };
  }, [debouncedSearch, gameType, mutateAsync, order, trimmedSearch]);

  const styles = useMemo(
    () => createStyles({ theme, top, isMobileDevice }),
    [isMobileDevice, theme, top],
  );

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.background]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <NavigationHeader
          showBackButton
          showSearchButton={false}
          roundedActions
        />

        <View style={styles.controlsContainer}>
          <SearchBarClient
            search={search}
            setSearch={setSearch}
            isPending={isSearching}
            order={order}
            onOrderChange={setOrder}
            gameType={gameType}
            onGameTypeChange={setGameType}
          />
        </View>
      </LinearGradient>

      <View style={styles.resultsContainer}>
        <SearchItems games={games} search={search} isPending={isSearching} />
      </View>
    </SafeAreaView>
  );
};

const createStyles = ({ theme, top, isMobileDevice }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    hero: {
      borderBottomLeftRadius: theme.spacing.xl,
      borderBottomRightRadius: theme.spacing.xl,
      overflow: 'hidden',
    },
    controlsContainer: {
      width: '100%',
      maxWidth: 820,
      alignSelf: 'center',
      paddingTop: NAVIGATION_HEADER_HEIGHT + top + theme.spacing.md,
      paddingHorizontal: isMobileDevice ? theme.spacing.md : theme.spacing.lg,
      paddingBottom: theme.spacing.lg + 60, // 60 IS HEIGHT OF FILTERS AND STUFF
    },
    resultsContainer: {
      flex: 1,
      paddingTop: theme.spacing.md,
      backgroundColor: theme.colors.background,
    },
  });
