/**
 * index.tsx — Entry Point
 * Determines initial route: onboarding vs. auth vs. main using persisted session
 */
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EventHubLogo from '../components/common/EventHubLogo';
import { Colors } from '../constants/Colors';

export default function Index() {
  const [destination, setDestination] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const checkInitialRoute = async () => {
      try {
        const userToken = await AsyncStorage.getItem('userToken');

        await new Promise((resolve) => setTimeout(resolve, 1200));

        if (!mounted) return;
        if (userToken) {
          setDestination('/(main)');
        } else {
          // Show Onboarding before Sign In whenever user is not signed in
          setDestination('/(onboarding)');
        }
      } catch {
        if (mounted) setDestination('/(onboarding)');
      }
    };
    checkInitialRoute();
    return () => {
      mounted = false;
    };
  }, []);

  if (!destination) {
    return (
      <View style={styles.splashContainer}>
        <EventHubLogo scale={1.2} withText />
      </View>
    );
  }

  return <Redirect href={destination as any} />;
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
