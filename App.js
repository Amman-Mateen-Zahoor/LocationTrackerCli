// import React, { useEffect } from 'react';
// import { View, Button, PermissionsAndroid, Alert, NativeModules } from 'react-native';

// const { LocationServiceModule } = NativeModules;

// export default function App() {
//   useEffect(() => {
//     PermissionsAndroid.requestMultiple([
//       PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//       PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION
//     ]).then(result => {
//       if (result['android.permission.ACCESS_FINE_LOCATION'] !== 'granted') {
//         Alert.alert("Permission Required", "App needs location permission.");
//       }
//     });
//   }, []);

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Button title="Start Tracking" onPress={() => LocationServiceModule.startService()} />
//       <Button title="Stop Tracking" onPress={() => LocationServiceModule.stopService()} />
//     </View>
//   );
// }

// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   Button,
//   Platform,
//   PermissionsAndroid,
//   DeviceEventEmitter,
//   NativeModules,
// } from 'react-native';

// const { LocationServiceModule } = NativeModules;

// const App = () => {
//   const [location, setLocation] = useState({ latitude: null, longitude: null });

//   useEffect(() => {
//     requestLocationPermission();

//     const subscription = DeviceEventEmitter.addListener('locationUpdated', (data) => {
//       setLocation({
//         latitude: data.latitude,
//         longitude: data.longitude,
//       });
//     });

//     return () => subscription.remove();
//   }, []);

//   const requestLocationPermission = async () => {
//     if (Platform.OS === 'android') {
//       try {
//         const granted = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
//         );
//         if (granted === PermissionsAndroid.RESULTS.GRANTED) {
//           console.log('✅ Location permission granted');
//         } else {
//           console.log('❌ Location permission denied');
//         }
//       } catch (err) {
//         console.warn('⚠️ Permission error:', err);
//       }
//     }
//   };

//   const startTracking = () => {
//     LocationServiceModule.startService();
//   };

//   const stopTracking = () => {
//     LocationServiceModule.stopService();
//   };

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text style={{ fontSize: 18, marginBottom: 20 }}>📡 Location Tracker CLI</Text>

//       <Button title="Start Tracking" onPress={startTracking} />
//       <View style={{ height: 10 }} />
//       <Button title="Stop Tracking" onPress={stopTracking} />

//       <View style={{ marginTop: 30 }}>
//         <Text style={{ fontSize: 16 }}>
//           Latitude: {location.latitude !== null ? location.latitude : 'Loading...'}
//         </Text>
//         <Text style={{ fontSize: 16 }}>
//           Longitude: {location.longitude !== null ? location.longitude : 'Loading...'}
//         </Text>
//       </View>
//     </View>
//   );
// };

// export default App;

import React, { useEffect, useState } from 'react';
import {
  Button,
  PermissionsAndroid,
  Platform,
  View,
  Text,
  NativeModules,
  NativeEventEmitter,
  ScrollView,
  StyleSheet
} from 'react-native';

const { LocationServiceModule } = NativeModules;

const App = () => {
  const [locationList, setLocationList] = useState([]);

  useEffect(() => {
    requestLocationPermission();

    const eventEmitter = new NativeEventEmitter(LocationServiceModule);
    const subscription = eventEmitter.addListener('locationUpdated', (location) => {
      setLocationList(prevList => [
        ...prevList,
        { latitude: location.latitude, longitude: location.longitude }
      ]);
    });

    return () => subscription.remove();
  }, []);

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        console.log('❌ Location permission denied');
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📡 Location Tracker CLI</Text>

      <View style={styles.buttonWrapper}>
        <Button title="Start Tracking" onPress={() => LocationServiceModule.startService()} />
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Stop Tracking" onPress={() => LocationServiceModule.stopService()} />
      </View>

      <Text style={styles.subtitle}>Tracked Locations:</Text>
      <ScrollView style={styles.scrollArea}>
        {locationList.map((loc, index) => (
          <Text key={index} style={styles.locationText}>
            {index + 1}. Lat: {loc.latitude}, Lon: {loc.longitude}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  buttonWrapper: { marginBottom: 15 },
  subtitle: { fontSize: 18, fontWeight: '600', marginTop: 10 },
  scrollArea: { marginTop: 10, maxHeight: 300 },
  locationText: { fontSize: 16, marginBottom: 5 }
});

export default App;
