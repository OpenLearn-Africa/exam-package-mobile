/**
 * @format
 */

import { AppRegistry } from 'react-native';
import Main from './src/main';
import { name as appName } from './app.json';
import './global.css';

AppRegistry.registerComponent(appName, () => Main);
