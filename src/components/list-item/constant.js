import { Platform } from 'react-native';

export const ChannelsLinearGradientColors = ({ theme }) => {
  return [theme.colors.background, theme.colors.grey];
};

export const ITEM_HEIGHT = Platform.OS === 'ios' ? 90 : 100;
