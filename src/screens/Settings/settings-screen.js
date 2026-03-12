import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { useTranslation } from 'react-i18next';
import { Avatar, useTheme } from '@rneui/themed';
import { useDispatch, useSelector } from 'react-redux';
import { material, systemWeights } from 'react-native-typography';

import { openLink } from '@src/utils/linkUtils';
import { Section } from '@src/features/settings/section';
import { SETTINGS_PAGE } from '@src/organization-config';
import { navigate } from '@src/navigations/RootNavigator';
import { ITEM_HEIGHT } from '@src/components/list-item/constant';
import { globalTextStyles } from '@src/utils/global-text-styles';
import { createListStyles } from '@src/components/list-item/styles';
import { SettingHeader } from '@src/features/settings/setting-header';
import { LANGUAGE, SUBSCRIPTION, THEME } from '@src/constants/routeNames';
import { DeleteUserModal } from '@src/features/users/components/delete-user-modal';

import {
  logout,
  selectIsLoggedIn,
} from '@src/store/redux/features/auth/authSlice';

export const SettingsScreen = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { user } = useSelector(state => state.auth);

  const dispatch = useDispatch();
  const styles = createStyles({ theme });
  const channelStyles = createListStyles({ theme, ITEM_HEIGHT });

  const isLoggedIn = !!useSelector(selectIsLoggedIn);

  const [isDeleteAccountModalVisible, setIsDeleteAccountModalVisible] =
    useState(false);

  const SECTIONS = [
    {
      header: t('settingsScreen.preferences'),
      id: '1-section',
      items: [
        {
          id: 'language',
          icon: 'globe',
          label: t('languageScreen.title'),
          type: 'select',
          iconType: 'feather',
          url: LANGUAGE,
        },
        {
          id: 'theme',
          icon: 'theme-light-dark',
          label: t('themeScreen.theme'),
          type: 'select',
          iconType: 'material-community',
          url: THEME,
        },
        {
          id: 'deleteAccount',
          icon: 'manage-accounts',
          label: t('settingsScreen.deleteAccount'),
          type: 'click',
          iconType: 'material',
          action: () => {
            setIsDeleteAccountModalVisible(true);
          },
        },
      ],
    },
    {
      header: t('settingsScreen.content'),
      id: '2-section',

      items: [
        {
          id: 'subscription',
          icon: 'film',
          label: t('subscriptionScreen.title'),
          type: 'select',
          iconType: 'ionicon',
          url: SUBSCRIPTION,
        },
      ],
    },
    {
      header: t('settingsScreen.help'),
      id: '3-section',

      items: [
        {
          id: 'termsconditions',
          icon: 'document-text',
          label: t('settingsScreen.termsAndCondition'),
          type: 'link',
          iconType: 'ionicon',
          url: SETTINGS_PAGE.helpLinks.termsOfService,
        },
        {
          id: 'contact',
          icon: 'mail',
          label: t('settingsScreen.support'),
          type: 'link',
          iconType: 'feather',
          url: SETTINGS_PAGE.helpLinks.contact,
        },
        {
          id: 'faq',
          icon: 'question-answer',
          label: t('navigation.info'),
          type: 'link',
          iconType: 'materialCommunity',
          url: SETTINGS_PAGE.helpLinks.faq,
        },
      ],
    },
  ];

  const sectionItemOnPress = ({ type, url, action }) => {
    if (type === 'link') {
      openLink(url);
    } else if (type === 'select') {
      navigate(url);
    } else if (type === 'click') {
      action();
    }
  };

  const username = `${user?.user_name}`;
  const email = `${user?.user_email}`;

  return (
    <SafeAreaView style={{ backgroundColor: theme.colors.background }}>
      <ScrollView
        bounces={false}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
        className="app-container"
      >
        <SettingHeader
          title={t('settingsScreen.title')}
          subtitle={
            isLoggedIn
              ? t('settingsScreen.subtitle')
              : t('settingsScreen.subtitleNotLoggedIn')
          }
        />

        {isLoggedIn && (
          <View style={styles.profile}>
            <View style={styles.profileContainer}>
              <View style={styles.profileAvatar}>
                <Avatar
                  source={undefined}
                  rounded
                  size="medium"
                  title={username?.slice(0, 2)}
                  titleStyle={channelStyles.avatarTitle}
                />
              </View>
              <View>
                <Text style={styles.profileEmail}>{username}</Text>
                <Text style={styles.profileName}>{email}</Text>
              </View>
            </View>
          </View>
        )}

        {isDeleteAccountModalVisible && (
          <DeleteUserModal
            toggleBottomSheet={setIsDeleteAccountModalVisible}
            isVisible={isDeleteAccountModalVisible}
          />
        )}

        {SECTIONS.map(({ header, items, id }) => (
          <View style={styles.section} key={id}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionHeaderText}>{header}</Text>
            </View>
            <Section
              items={items}
              onPress={sectionItemOnPress}
              sectionId={id}
              key={id}
            />
          </View>
        ))}

        <TouchableOpacity
          style={styles.signoutContainer}
          onPress={() => dispatch(logout())}
        >
          <Text style={styles.signout}>{t('settingsScreen.signout')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      paddingVertical: theme.spacing.xl,
      margin: 0,
      paddingBottom: theme.spacing.xl,
    },
    profile: {
      padding: theme.spacing.lg,
      backgroundColor: theme.colors.background,
    },
    profileContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    profileAvatar: {
      width: 60,
      height: 60,
      borderRadius: 9999,
      marginRight: theme.spacing.lg,
      backgroundColor: theme.colors.grey,
      justifyContent: 'center',
      alignItems: 'center',
    },
    profileName: {
      ...material.subheading,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
    profileEmail: {
      marginTop: theme.spacing.xs,
      ...material.body1,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
    section: {
      paddingTop: theme.spacing.lg,
    },
    sectionHeader: {
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
    },
    sectionHeaderText: {
      textTransform: 'uppercase',
      ...systemWeights.regular,
      ...material.subheading,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
    signout: {
      ...material.body2,
      color: theme.colors.foreground,
      ...globalTextStyles,
    },
    signoutContainer: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: theme.spacing.sm,
      paddingBottom: theme.spacing.xl,
    },
  });
