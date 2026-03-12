import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { material } from 'react-native-typography';
import { useTheme, Tab, TabView } from '@rneui/themed';
import { View, StyleSheet, FlatList } from 'react-native';

import { globalTextStyles } from '@src/utils/global-text-styles';
import { ORGANIZATION_CONFIG } from '@src/organization-config';
import { SkeletonClubs } from '@src/components/skeleton/skeleton-clubs';
import { useGetUserTicket } from '@src/features/subscriptions/api/use-get-user-ticket';
import { useGetUserProfile } from '@src/features/subscriptions/api/use-get-user-profile';
import { SubscriptionItem } from '@src/features/subscriptions/components/subscription-item';
import { NoSubscriptionItem } from '@src/features/subscriptions/components/no-subscription-item';

export default function SubscriptionScreen() {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { user } = useSelector(state => state.auth);

  const styles = createStyles({ theme });

  const [index, setIndex] = useState(0);

  const { data: userDetails, isLoading: isUserProfileLoading } =
    useGetUserProfile({
      organizationId: ORGANIZATION_CONFIG.organizationId,
      token: user?.user_token,
    });

  const { data: userTicket, isLoading: isUserTicketLoading } = useGetUserTicket(
    {
      organizationId: ORGANIZATION_CONFIG.organizationId,
      token: user?.user_token,
    },
  );

  const isLoading = isUserProfileLoading || isUserTicketLoading;

  if (isLoading) {
    return (
      <View style={styles.container}>
        <SkeletonClubs />
      </View>
    );
  }

  const products = userDetails.buyerProducts;

  const tickets = userTicket.data;

  return (
    <View style={styles.container}>
      <Tab
        value={index}
        onChange={setIndex}
        indicatorStyle={styles.tab}
        variant="default"
      >
        <Tab.Item
          title={t('subscriptionScreen.products')}
          titleStyle={styles.tabItem}
          icon={{
            name: 'list',
            type: 'feather',
            color: theme.colors.foreground,
          }}
        />
        <Tab.Item
          title={t('subscriptionScreen.tickets')}
          titleStyle={styles.tabItem}
          icon={{
            name: 'ticket',
            type: 'material-community',
            color: theme.colors.foreground,
          }}
        />
      </Tab>

      <TabView value={index} onChange={setIndex} animationType="spring">
        <TabView.Item style={styles.tabView} className="app-container">
          <FlatList
            data={products}
            keyExtractor={item => item?.sku + item?.name}
            renderItem={({ item }) => (
              <SubscriptionItem item={item} type="product" />
            )}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={<NoSubscriptionItem />}
          />
        </TabView.Item>

        <TabView.Item style={styles.tabView} className="app-container">
          <FlatList
            data={tickets}
            keyExtractor={item => item?.sku + item?.name}
            renderItem={({ item }) => (
              <SubscriptionItem item={item} type="ticket" />
            )}
            showsVerticalScrollIndicator={false}
          />
        </TabView.Item>
      </TabView>
    </View>
  );
}

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    tab: { backgroundColor: theme.colors.primary, height: 3 },

    tabItem: {
      ...material.body2,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
    tabView: {
      flex: 1,
    },
  });
