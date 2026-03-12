import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import React, { useMemo, useState } from 'react';

import { useTheme } from '@rneui/themed';
import { StyleSheet, Text, View } from 'react-native';

import { IMAGES } from '@src/assets/images';
import { useGetOrganization } from '@src/features/organization/api/use-get-organization';
import { material } from 'react-native-typography';

export const BannerClub = ({ organizationId, showHeader }) => {
  const { theme } = useTheme();
  const isDark = theme.mode === 'dark';

  const { data: organizationData } = useGetOrganization();

  const [logoLoadError, setLogoLoadError] = useState(false);

  const styles = createStyles({
    theme,
    showHeader,
  });
  const currentClub = useMemo(
    () =>
      organizationData?.organization?.subOrganizations?.find(
        item => item?.organizationId * 1 === organizationId * 1,
      ),
    [organizationData?.organization?.subOrganizations, organizationId],
  );

  const logoSource =
    !logoLoadError && currentClub?.logoUrl
      ? { uri: currentClub.logoUrl }
      : IMAGES.DEFAULT_ASSET_IMAGE;
  const displayName = (currentClub?.name || '').toUpperCase();

  const gradientColors = [
    theme.colors.background,
    isDark ? theme.colors.white : theme.colors.brandHover,
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerCard}
      >
        <View style={styles.content}>
          <View style={styles.logoShell}>
            <FastImage
              source={logoSource}
              resizeMode="contain"
              style={styles.logo}
              onError={() => setLogoLoadError(true)}
            />
          </View>
          <Text style={styles.title} numberOfLines={2}>
            {displayName || 'CLUB'}
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const createStyles = ({ theme, showHeader }) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      marginVertical: showHeader ? 20 : 0,
      paddingHorizontal: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerCard: {
      width: '100%',
      borderRadius: theme.spacing.md,
      borderWidth: showHeader ? 0 : 1,
      borderColor: `${theme.colors.foreground}22`,
      minHeight: 200,
      justifyContent: 'center',
      alignItems: 'center',
    },
    content: {
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.lg,
    },
    logoShell: {
      width: 80,
      height: 80,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.white,
      borderRadius: theme.spacing.md,
    },
    logo: {
      width: 60,
      height: 60,
    },
    title: {
      ...material.title,
      width: '100%',
      color: theme.colors.white,
      textAlign: 'center',
      letterSpacing: 0.5,
    },
  });
