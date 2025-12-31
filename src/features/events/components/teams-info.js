import { useTheme } from '@rneui/themed';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { material, systemWeights } from 'react-native-typography';
import LinearGradient from 'react-native-linear-gradient';
import FastImage from 'react-native-fast-image';

import { IMAGES } from '@src/assets/images';
import { EVENT_TYPE } from '@src/constants/action';
import { findEventType } from '@src/utils/findEventType';
import { isPractiseGame } from '@src/features/events/utils';
import { globalTextStyles } from '@src/utils/global-text-styles';
import { LiveBadge } from '@src/features/events/components/live-badge';

export const TeamsInfo = ({ game }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const [homeImageError, setHomeImageError] = useState(false);
  const [awayImageError, setAwayImageError] = useState(false);

  const styles = createStyles({ theme });
  const currentEventType = findEventType(game);
  const live = currentEventType === EVENT_TYPE.live;

  const isPractiseGameType = isPractiseGame(game);

  return (
    <View style={styles.card}>
      <Text style={styles.series}>
        {game?.levelName ||
          game?.seriesName ||
          (isPractiseGameType && t('event.practise'))}
      </Text>

      <View style={styles.teamsRow}>
        {/* Home Team */}
        <View style={styles.teamBlock}>
          <FastImage
            source={
              homeImageError
                ? IMAGES.DEFAULT_ASSET_IMAGE
                : { uri: game.homeTeamLogoUrl || game.homeClubImage }
            }
            style={styles.logo}
            resizeMode="contain"
            onError={() => setHomeImageError(true)}
          />
          <Text style={styles.teamName} numberOfLines={2}>
            {game.homeTeamName}
          </Text>
        </View>

        {/* VS Badge */}
        <LinearGradient
          colors={[theme.colors.background, theme.colors.grey]}
          style={styles.vsContainer}
        >
          <Text style={styles.vs}>VS</Text>
        </LinearGradient>

        {/* Away Team */}
        <View style={styles.teamBlock}>
          <FastImage
            source={
              awayImageError
                ? IMAGES.DEFAULT_ASSET_IMAGE
                : { uri: game.awayTeamLogoUrl || game.awayClubImage }
            }
            style={styles.logo}
            resizeMode="contain"
            onError={() => setAwayImageError(true)}
          />
          <Text style={styles.teamName} numberOfLines={2}>
            {game.awayTeamName}
          </Text>
        </View>
      </View>

      {live && <LiveBadge />}
    </View>
  );
};

export default TeamsInfo;

const createStyles = ({ theme }) =>
  StyleSheet.create({
    series: {
      textAlign: 'center',
      marginBottom: theme.spacing.md,
      ...material.body1,
      ...systemWeights.bold,
      color: theme.colors.background,
      ...globalTextStyles,
    },
    card: {
      marginVertical: theme.spacing.lg,
      padding: theme.spacing.lg,
      borderRadius: theme.spacing.sm,
      backgroundColor: theme.colors.white,
      elevation: theme.spacing.sm,
      alignItems: 'center',
    },

    teamsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    teamBlock: {
      flex: 1,
      alignItems: 'center',
    },
    logo: {
      width: 70,
      height: 70,
      marginBottom: theme.spacing.sm,
      borderRadius: theme.spacing.sm,
    },
    teamName: {
      ...material.body1,
      ...systemWeights.bold,
      color: theme.colors.brand,
      textAlign: 'center',
      maxWidth: Dimensions.get('screen').width / 3.5,
      ...globalTextStyles,
    },
    vsContainer: {
      width: 50,
      height: 50,
      borderRadius: 25,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: theme.spacing.md,
    },
    vs: {
      ...material.title,
      color: theme.colors.white,
      ...systemWeights.semibold,
      ...globalTextStyles,
    },
  });
