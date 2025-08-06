import { AppRegistry } from 'react-native';
import App from './App';
import backgroundTask from './LocationTask';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
AppRegistry.registerHeadlessTask('LocationTask', () => backgroundTask); // ✅ Good
