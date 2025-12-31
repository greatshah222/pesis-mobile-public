import React from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet, View } from 'react-native';
import { Icon, ListItem, useTheme, useThemeMode } from '@rneui/themed';

import { createListStyles } from '@src/components/list-item/styles';
import { setDeviceTheme } from '@src/store/redux/features/device/deviceSlice';

const items = [
  {
    id: 'light',
    label: 'themeScreen.light',
    icon: 'sun',
  },
  {
    id: 'dark',
    label: 'themeScreen.dark',
    icon: 'moon',
  },
];

export const ThemeScreen = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { mode, setMode } = useThemeMode();

  const styles = createStyles({ theme });
  const listStyles = createListStyles({ theme, ITEM_HEIGHT: 60 });

  return (
    <View style={styles.container} className="app-container">
      <FlatList
        data={items}
        keyExtractor={item => item?.id}
        renderItem={({ item }) => {
          const { id, label, icon } = item;
          const isSelected = mode === id;

          return (
            <ListItem
              key={id}
              onPress={() => {
                setMode(id);
                dispatch(setDeviceTheme(id));
              }}
              bottomDivider
              containerStyle={listStyles.secondaryContainer}
            >
              <Icon
                name={icon}
                size={16}
                color={theme.colors.foreground}
                type="feather"
              />
              <ListItem.Content>
                <ListItem.Title style={listStyles.listItemTitle}>
                  {t(label)}
                </ListItem.Title>
              </ListItem.Content>

              {isSelected && (
                <Icon
                  type="feather"
                  name="check-circle"
                  size={16}
                  color={theme.colors.foreground}
                />
              )}
            </ListItem>
          );
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
    },
  });
