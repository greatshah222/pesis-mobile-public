import { useNavigation } from '@react-navigation/native';
import { Icon, useTheme } from '@rneui/themed';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';

import { IMAGES } from '@src/assets/images';
import { SEARCH } from '@src/constants/routeNames';
import { NAVIGATION_HEADER_HEIGHT } from '@src/constants/action';

export const NavigationHeader = ({
  showBackButton = false,
  showSearchButton = true,
  roundedActions = false,
}) => {
  const { theme } = useTheme();
  const navigation = useNavigation();

  const { top, left, right } = useSafeAreaInsets();

  const styles = createStyles({ theme, top, left, right, roundedActions });

  return (
    <View style={styles.container}>
      {showBackButton ? (
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.actionButton}
        >
          <Icon
            name="arrow-back"
            type="material"
            size={25}
            color={theme.colors.foreground}
          />
        </TouchableOpacity>
      ) : (
        <View style={styles.actionSpacer} />
      )}
      <Image
        source={{ uri: IMAGES.ORGANIZATION_LOGO }}
        style={styles.logo}
        resizeMode="contain"
      />
      {showSearchButton ? (
        <TouchableOpacity
          onPress={() => navigation.navigate(SEARCH)}
          style={styles.actionButton}
          accessibilityLabel="Search"
          accessibilityRole="button"
        >
          <Icon
            name="search"
            type="feather"
            size={25}
            color={theme.colors.foreground}
          />
        </TouchableOpacity>
      ) : (
        <View style={styles.actionSpacer} />
      )}
    </View>
  );
};

const createStyles = ({ theme, top, left, right, roundedActions }) =>
  StyleSheet.create({
    container: {
      height: NAVIGATION_HEADER_HEIGHT + top,
      paddingTop: top,
      paddingLeft: left + theme.spacing.lg,
      paddingRight: right + theme.spacing.lg,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: theme.colors.primary,

      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 999,
    },
    logo: {
      height: '100%',
      width: 150,
      alignSelf: 'center',
      resizeMode: 'contain',
    },
    actionButton: {
      width: roundedActions ? 44 : 28,
      height: roundedActions ? 44 : 28,
      borderRadius: roundedActions ? 22 : 0,
      backgroundColor: roundedActions
        ? 'rgba(255, 255, 255, 0.12)'
        : 'transparent',
      alignItems: 'center',
      justifyContent: 'center',
    },
    actionSpacer: {
      width: roundedActions ? 44 : 28,
      height: roundedActions ? 44 : 28,
    },
  });
