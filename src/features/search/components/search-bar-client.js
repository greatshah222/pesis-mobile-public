import {
  Keyboard,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useTranslation } from 'react-i18next';
import { Icon, useTheme } from '@rneui/themed';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { material } from 'react-native-typography';

import { EVENT_TYPE } from '@src/constants/action';
import { globalTextStyles } from '@src/utils/global-text-styles';
import { SearchFilter } from '@src/features/search/components/search-filter';

export const SearchBarClient = ({
  setSearch,
  search = '',
  isPending,
  order,
  onOrderChange,
  gameType = EVENT_TYPE.all,
  onGameTypeChange,
}) => {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const inputRef = useRef(null);
  const [activeSelect, setActiveSelect] = useState(null);
  const [pendingSelect, setPendingSelect] = useState(null);
  const styles = useMemo(() => createStyles({ theme }), [theme]);
  const showClearButton = search.length > 0;

  useEffect(() => {
    if (pendingSelect === null) {
      return undefined;
    }

    let hasOpened = false;

    const openPendingSelect = () => {
      if (hasOpened) {
        return;
      }

      hasOpened = true;
      setActiveSelect(current =>
        current === pendingSelect ? null : pendingSelect,
      );
      setPendingSelect(null);
    };

    const keyboardHideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const subscription = Keyboard.addListener(
      keyboardHideEvent,
      openPendingSelect,
    );

    const fallbackTimer = setTimeout(
      openPendingSelect,
      Platform.OS === 'ios' ? 180 : 80,
    );

    return () => {
      subscription.remove();
      clearTimeout(fallbackTimer);
    };
  }, [pendingSelect]);

  const handleClear = () => {
    setSearch('');
  };

  const handleOpenSelect = key => {
    if (!inputRef.current?.isFocused?.()) {
      setActiveSelect(current => (current === key ? null : key));
      return;
    }

    setPendingSelect(key);
    inputRef.current.blur();
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View>
          <Icon
            name="search"
            type="feather"
            size={18}
            color={theme.colors.white}
          />
        </View>

        <TextInput
          ref={inputRef}
          placeholder={t('searchScreen.typeHere')}
          placeholderTextColor={styles.placeholderText.color}
          onChangeText={setSearch}
          onFocus={() => {
            setPendingSelect(null);
            setActiveSelect(null);
          }}
          value={search}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          selectionColor={theme.colors.white}
          underlineColorAndroid="transparent"
          style={styles.input}
        />

        {isPending ? (
          <Icon
            name="loader"
            type="feather"
            size={18}
            color={styles.closeIcon.color}
            className="animate-spin"
          />
        ) : null}

        {showClearButton ? (
          <TouchableOpacity onPress={handleClear}>
            <Icon
              name="close-circle"
              type="ionicon"
              size={18}
              color={styles.closeIcon.color}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      <SearchFilter
        order={order}
        onOrderChange={onOrderChange}
        gameType={gameType}
        onGameTypeChange={onGameTypeChange}
        activeSelect={activeSelect}
        setActiveSelect={setActiveSelect}
        onOpenSelect={handleOpenSelect}
        isPending={isPending}
      />
    </View>
  );
};

const createStyles = ({ theme }) => {
  const surfaceTint = `${theme.colors.white}18`;
  const borderTint = `${theme.colors.white}22`;

  return StyleSheet.create({
    container: {
      gap: theme.spacing.lg,
    },
    searchRow: {
      width: '100%',
      minHeight: 58,
      borderRadius: theme.spacing.md,
      backgroundColor: surfaceTint,
      borderWidth: 1,
      borderColor: borderTint,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.lg,
      gap: theme.spacing.md,
    },
    input: {
      ...material.body1,
      ...globalTextStyles,
      flex: 1,
      alignSelf: 'stretch',
      color: theme.colors.white,
      backgroundColor: 'transparent',
      includeFontPadding: false,
      paddingHorizontal: 0,
      paddingVertical: theme.spacing.md + theme.spacing.xs,
      textAlignVertical: 'center',
    },

    closeIcon: {
      color: theme.colors.grey,
    },
    placeholderText: {
      color: theme.colors.grey,
    },
  });
};
