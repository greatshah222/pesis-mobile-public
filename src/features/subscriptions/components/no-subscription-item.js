import { Icon, useTheme } from '@rneui/themed';
import { useTranslation } from 'react-i18next';
import { material } from 'react-native-typography';
import { StyleSheet, Text, View } from 'react-native';

import { globalTextStyles } from '@src/utils/global-text-styles';

export const NoSubscriptionItem = () => {
  const { theme } = useTheme();

  const { t } = useTranslation();

  const styles = createStyles({ theme });

  return (
    <View style={styles.card} className="app-container">
      <View style={styles.content}>
        <Icon name="subscriptions" type="material" size={50} color="#888" />
        <Text style={styles.text}>
          {t('subscriptionScreen.noSubscription')}
        </Text>
        <Text style={styles.subtext}>
          {t('subscriptionScreen.noSubscriptionMessage')}
        </Text>
      </View>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.background,
      borderRadius: theme.spacing.sm,
      borderColor: theme.colors.grey,
      borderWidth: theme.spacing.xs,
      elevation: theme.spacing.sm,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: theme.spacing.md,
      gap: theme.spacing.sm,
      margin: 'auto',
      paddingVertical: 20,
      marginTop: 20,
      maxWidth: 500,
      width: 400,
    },
    content: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center',
    },

    text: {
      textAlign: 'center',
      ...material.headline,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
    subtext: {
      textAlign: 'center',
      ...material.caption,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
  });
