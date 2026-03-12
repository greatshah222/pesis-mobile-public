import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import FastImage from 'react-native-fast-image';
import { useTheme, Icon } from '@rneui/themed';
import { material } from 'react-native-typography';
import { useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { IMAGES } from '@src/assets/images';
import { EVENT } from '@src/constants/routeNames';
import { EVENT_TYPE } from '@src/constants/action';
import { isPractiseGame } from '@src/features/events/utils';
import { globalTextStyles } from '@src/utils/global-text-styles';
import { LiveBadge } from '@src/features/events/components/live-badge';

export const Event = ({ game, type }) => {
  const { isMobileDevice } = false;

  const { theme } = useTheme();
  const { t } = useTranslation();
  const styles = createStyles({ theme, isMobileDevice });
  const navigation = useNavigation();

  const live = type === EVENT_TYPE.live;

  const [homeImageError, setHomeImageError] = useState(false);
  const [awayImageError, setAwayImageError] = useState(false);

  const isPractiseGameType = isPractiseGame(game);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate(EVENT, {
          eventId: game?.eventId,
          organizationId: game?.organizationId,
        })
      }
    >
      {live && <LiveBadge style={styles.liveBadge} />}

      <View style={styles.row}>
        <View style={styles.teamCol}>
          <FastImage
            style={styles.logo}
            source={
              homeImageError
                ? IMAGES.DEFAULT_ASSET_IMAGE
                : { uri: game?.homeTeamLogoUrl || game?.homeClubImage }
            }
            onError={() => setHomeImageError(true)}
            resizeMode="contain"
          />
          <Text
            style={[
              styles.subtitle,
              {
                color: theme.colors.black,
              },
            ]}
            numberOfLines={1}
          >
            {game?.homeTeamName || game?.homeClubName}
          </Text>
        </View>

        {/* Center info */}
        <View style={styles.centerCol}>
          <View className="items-center">
            <Text style={styles.title}>
              {new Date(
                game?.startTimePublic || game?.startTime,
              ).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
            <Text style={styles.subtitle}>
              {new Date(
                game?.startTimePublic || game?.startTime,
              ).toLocaleDateString()}
            </Text>
          </View>
          <View className="items-center">
            <Text style={[styles.title]} numberOfLines={1}>
              {game?.levelName ||
                game?.seriesName ||
                (isPractiseGameType && t('event.practise'))}
            </Text>
          </View>
        </View>

        {/* Away team */}
        <View style={styles.teamCol}>
          <FastImage
            style={styles.logo}
            source={
              awayImageError
                ? IMAGES.DEFAULT_ASSET_IMAGE
                : { uri: game?.awayTeamLogoUrl || game?.awayClubImage }
            }
            onError={() => setAwayImageError(true)}
            resizeMode="contain"
          />
          <Text style={styles.subtitle} numberOfLines={1}>
            {game?.awayTeamName || game?.awayClubName}
          </Text>
        </View>

        {/* Play Icon */}
        <Icon
          name="controller-play"
          type="entypo"
          size={30}
          color={theme.colors.grey}
          containerStyle={styles.playIcon}
        />
      </View>
    </TouchableOpacity>
  );
};

const createStyles = ({ theme, isMobileDevice }) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      backgroundColor: theme.colors.foreground,
      borderRadius: theme.spacing.sm,
      padding: theme.spacing.md,
      marginVertical: theme.spacing.md,
      alignItems: 'center',
      justifyContent: 'space-between',
      flex: 1,
      height: 100,
    },
    row: {
      flexDirection: 'row',
      flex: 1,
      alignItems: 'center',
    },
    teamCol: {
      width: 70,
      alignItems: 'center',
    },
    logo: {
      width: 50,
      height: 50,
      marginBottom: theme.spacing.xs,
    },

    centerCol: {
      flex: 1,
      alignItems: 'center',
      paddingHorizontal: theme.spacing.sm,
      justifyContent: 'space-around',
      gap: theme.spacing.md,
    },
    title: {
      ...material.subheading,
      color: theme.colors.background,
      ...globalTextStyles,
    },

    subtitle: {
      ...material.caption,
      color: theme.colors.background,

      ...globalTextStyles,
    },

    playIcon: {
      marginLeft: theme.spacing.sm,
    },
    liveBadge: {
      position: 'absolute',
      top: theme.spacing.sm,
      right: theme.spacing.sm,
    },
  });
