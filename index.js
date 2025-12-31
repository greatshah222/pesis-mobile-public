/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

import './src/assets/fonts/Urbanist.ttf';

// https://blog.logrocket.com/how-to-add-custom-fonts-react-native/
// https://www.youtube.com/watch?v=IIEngRn3PKk&ab_channel=karl_8080
AppRegistry.registerComponent(appName, () => App);
