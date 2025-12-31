import { Icon, useTheme } from '@rneui/themed';
import { useTranslation } from 'react-i18next';
import { material } from 'react-native-typography';
import { StyleSheet, Text, View } from 'react-native';

import { globalTextStyles } from '@src/utils/global-text-styles';

export const NoEvent = () => {
  const { theme } = useTheme();

  const { t } = useTranslation();

  const styles = createStyles({ theme });

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        {/* <Icon name="sports-esports" type="material" size={50} color="#888" /> */}
        <Text style={styles.text}>{t('events.noGameAvailable')}</Text>
      </View>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      backgroundColor: theme.colors.white,
      borderRadius: theme.spacing.sm,
      padding: theme.spacing.md,
      marginVertical: theme.spacing.md,
      alignItems: 'center',
      justifyContent: 'space-between',
      flex: 1,
      height: 100,
    },
    content: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center',
    },

    text: {
      textAlign: 'center',
      ...material.caption,
      color: theme.colors.background,
      ...globalTextStyles,
    },
  });
