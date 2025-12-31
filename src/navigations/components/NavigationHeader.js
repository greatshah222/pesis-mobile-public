import { Icon, useTheme } from '@rneui/themed';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';

import { AppConfig } from '@src/config';
import { NAVIGATION_HEADER_HEIGHT } from '@src/constants/action';
import { useNavigation } from '@react-navigation/native';
import { IMAGES } from '@src/assets/images';

export const NavigationHeader = ({}) => {
  const { theme } = useTheme();
  const navigation = useNavigation();

  const { top, left, right } = useSafeAreaInsets();

  const styles = createStyles({ theme, top, left, right });

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => {}} className="opacity-0">
        <Icon
          name="menu"
          type="material"
          size={25}
          color={theme.colors.foreground}
        />
      </TouchableOpacity>
      <Image
        source={IMAGES.ORGANIZATION_LOGO}
        style={styles.logo}
        resizeMode="contain"
      />
      <View style={{ width: 25 }} />
    </View>
  );
};

const createStyles = ({ theme, top, left, right }) =>
  StyleSheet.create({
    container: {
      height: NAVIGATION_HEADER_HEIGHT + top,
      paddingTop: top,
      paddingLeft: left + theme.spacing.md, // add left safe area
      paddingRight: right + theme.spacing.md, // add right safe area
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
  });
