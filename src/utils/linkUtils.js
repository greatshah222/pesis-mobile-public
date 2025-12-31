import { Linking } from 'react-native';

export function openLink(url) {
  Linking.openURL(url);
}
