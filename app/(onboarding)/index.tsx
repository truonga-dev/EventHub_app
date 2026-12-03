/**
 * Onboarding Screen — 3-slide carousel
 * Figma: Onboarding 1, 2, 3
 */
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Spacing, BorderRadius } from '../../constants/Spacing';
import { FontFamily, FontSize } from '../../constants/Typography';
import { useEventStore } from '../../constants/eventStore';

const { width, height } = Dimensions.get('window');

type Slide = {
  id: string;
  title: string;
  description: string;
  image: any;
  bgColor: string;
};

const SLIDES: Slide[] = [
  {
    id: '1',
    title: 'Explore Upcoming and\nNearby Events',
    description:
      'In publishing and graphic design, Lorem is a placeholder text commonly used to demonstrate.',
    image: require('../../assets/images/onboarding1.png'),
    bgColor: '#5669FF',
  },
  {
    id: '2',
    title: 'We Have Modern Events\nCalendar Feature',
    description:
      'In publishing and graphic design, Lorem is a placeholder text commonly used to demonstrate.',
    image: require('../../assets/images/onboarding2.png'),
    bgColor: '#5669FF',
  },
  {
    id: '3',
    title: 'To Look Up More Events or\nActivities Nearby By Map',
    description:
      'In publishing and graphic design, Lorem is a placeholder text commonly used to demonstrate.',
    image: require('../../assets/images/onboarding3.png'),
    bgColor: '#5669FF',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const isAuthenticated = useEventStore((state) => state.isAuthenticated);
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: Array<{ index?: number | null }> }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        setCurrentIndex(viewableItems[0].index);
      }
    }
  ).current;

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      handleGetStarted();
    }
  };

  const finishOnboarding = async () => {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    if (isAuthenticated) {
      router.replace('/(main)' as any);
    } else {
      router.replace('/(auth)/sign-in');
    }
  };

  const handleSkip = finishOnboarding;
  const handleGetStarted = finishOnboarding;

  const renderSlide = ({ item }: { item: Slide }) => (
    <View style={styles.slide}>
      {/* Phone mockup area - top section */}
      <View style={styles.imageContainer}>
        <Image
          source={item.image}
          style={styles.slideImage}
          resizeMode="contain"
        />
      </View>

      {/* Bottom card */}
      <View style={styles.card}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>

        {/* Navigation Row */}
        <View style={styles.navRow}>
          <TouchableOpacity onPress={handleSkip}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>

          {/* Dot indicators */}
          <View style={styles.dotsContainer}>
            {SLIDES.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, i === currentIndex && styles.dotActive]}
              />
            ))}
          </View>

          <TouchableOpacity onPress={handleNext}>
            <Text style={styles.nextText}>
              {currentIndex === SLIDES.length - 1 ? 'Start' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        scrollEventThrottle={16}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5', // or white, assuming light background for images
  },
  slide: {
    width,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  imageContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },
  slideImage: {
    width: width * 0.8,
    height: height * 0.5,
  },
  card: {
    backgroundColor: '#5669FF', // Colors.primary
    borderTopLeftRadius: BorderRadius['3xl'],
    borderTopRightRadius: BorderRadius['3xl'],
    padding: Spacing.xl,
    paddingTop: Spacing['2xl'],
    paddingBottom: 50,
    width: '100%',
    minHeight: height * 0.35,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize['2xl'],
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: Spacing.md,
    lineHeight: 34,
  },
  description: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing['2xl'],
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
  },
  skipText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
    color: 'rgba(255, 255, 255, 0.5)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  nextText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: '#FFFFFF',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dotActive: {
    width: 8,
    backgroundColor: '#FFFFFF',
  },
});
