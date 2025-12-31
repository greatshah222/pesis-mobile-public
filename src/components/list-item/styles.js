import { StyleSheet } from 'react-native';
import { material, systemWeights } from 'react-native-typography';

import { globalTextStyles } from '@src/utils/global-text-styles';

export const createListStyles = ({ theme, ITEM_HEIGHT, isActive }) =>
  StyleSheet.create({
    secondaryContainer: {
      //CHECKED
      backgroundColor: isActive ? theme.colors.grey : theme.colors.background,
      margin: 0,
      padding: 0,
      width: '100%',
      flex: 1,
      ...(ITEM_HEIGHT ? { height: ITEM_HEIGHT } : {}),
    },

    listItemTitle: {
      // CHECKED

      ...systemWeights.light,
      ...material.subheading,
      color: theme.colors.foreground,

      alignSelf: 'flex-start',
      ...globalTextStyles,
    },

    listItemSubtitle: {
      // CHECKED

      ...systemWeights.light,
      ...material.caption,
      color: theme.colors.grey,
      ...globalTextStyles,
    },

    avatarTitle: {
      // CHECKED

      textAlign: 'center',
      backgroundColor: theme.colors.grey,
      padding: theme.spacing.sm,
      borderRadius: 20, // Applies rounded corners
      ...globalTextStyles,
    },
  });
