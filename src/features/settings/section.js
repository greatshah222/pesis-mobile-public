import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, ListItem, useTheme } from '@rneui/themed';

import { createListStyles } from '@src/components/list-item/styles';

export const Section = ({ items, onPress, sectionId }) => {
  const { theme } = useTheme();
  const styles = createStyles({ theme });
  const listStyles = createListStyles({ theme, ITEM_HEIGHT: 60 });

  return (
    <View>
      {items.map(
        ({ id, label, icon, type, value, iconType, url, action }, index) => (
          <ListItem
            key={`${sectionId}-${id}-${index}`}
            onPress={() => onPress({ type, label, value, url, action })}
            containerStyle={[listStyles.secondaryContainer]}
            bottomDivider
          >
            <Icon
              color={theme.colors.foreground}
              name={icon}
              type={iconType}
              size={22}
            />
            <ListItem.Content>
              <ListItem.Title style={listStyles.listItemTitle}>
                {label}
              </ListItem.Title>
            </ListItem.Content>

            {(type === 'select' || type === 'link' || type === 'click') && (
              <ListItem.Chevron />
            )}
          </ListItem>
        ),
      )}
    </View>
  );
};

const createStyles = ({ theme }) => StyleSheet.create({});
