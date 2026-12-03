/**
 * index.tsx — Entry Point
 * Determines initial route: onboarding vs. auth vs. main
 */
import { Redirect, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EventHubLogo from '../components/common/EventHubLogo';
import { Colors } from '../constants/Colors';

const { width, height } = Dimensions.get('window');

export default function Index() {
  const [destination, setDestination] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    checkInitialRoute();
  }, []);

  const checkInitialRoute = async () => {
    try {
      const hasSeenOnboarding = await AsyncStorage.getItem('hasSeenOnboarding');
      const userToken = await AsyncStorage.getItem('userToken');

      // Show Splash Screen briefly to match Figma
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (!hasSeenOnboarding) {
        setDestination('/(onboarding)');
      } else if (!userToken) {
        setDestination('/(auth)/sign-in');
      } else {
        setDestination('/(main)');
      }
    } catch {
      setDestination('/(onboarding)');
    }
  };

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
