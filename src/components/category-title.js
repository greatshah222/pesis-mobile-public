import React from 'react';

import { useTheme } from '@rneui/themed';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { material, systemWeights } from 'react-native-typography';

import { globalTextStyles } from '@src/utils/global-text-styles';

import CustomPressable from '@src/components/common/CustomPressable';

export function CategoryTitle({
  title,
  showViewAll = true,
  onViewAllPress,
  total,
  useSubHeader,
}) {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const styles = createStyles({ theme });

  return (
    <View style={styles.mainContainer}>
      <View className="flex flex-row items-center gap-1">
        <Text
          style={[
            styles.categoryTitle,
            useSubHeader && styles.subHeaderTitle, // ✅ Apply smaller font if subheader
          ]}
        >
          {t(title)}
        </Text>

        {total > 0 ? (
          <Text
            style={{
              ...styles.total,
            }}
          >{` (${total})`}</Text>
        ) : null}
      </View>

      {showViewAll && (
        <CustomPressable onPress={onViewAllPress}>
          <Text style={styles.viewAllTitle}>{t('shared.viewAll')}</Text>
        </CustomPressable>
      )}
    </View>
  );
}

const createStyles = ({ theme }) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: theme.spacing.sm,
      alignItems: 'center',
    },
    categoryTitle: {
      ...systemWeights.bold,
      ...material.title,
      ...globalTextStyles,

      color: theme.colors.foreground,
    },

    subHeaderTitle: {
      ...material.subheading,
      color: theme.colors.foreground,
    },
    viewAllTitle: {
      ...systemWeights.light,
      ...material.caption,
      ...globalTextStyles,

      color: theme.colors.primary,
    },
    total: {
      ...systemWeights.bold,
      ...material.caption,

      ...globalTextStyles,

      color: theme.colors.foreground,
    },
  });
