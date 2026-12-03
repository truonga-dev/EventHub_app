/**
 * Map View Screen
 * Figma: Map View (node 704:6470)
 */
import React, { useState, useRef, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../../constants/Colors';
import { Spacing, BorderRadius, Shadow } from '../../../constants/Spacing';
import { FontFamily } from '../../../constants/Typography';
import { CATEGORIES, Event } from '../../../constants/MockData';
import { useEventStore } from '../../../constants/eventStore';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.84;

export default function MapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView>(null);
  const flatListRef = useRef<FlatList<Event>>(null);

  const events = useEventStore((state) => state.events);
  const bookmarkedEventIds = useEventStore((state) => state.bookmarkedEventIds);
  const toggleBookmark = useEventStore((state) => state.toggleBookmark);
  const selectedCoords = useEventStore((state) => state.selectedCoords);
  const setSelectedLocation = useEventStore((state) => state.setSelectedLocation);

  useEffect(() => {
    if (selectedCoords) {
      mapRef.current?.animateToRegion(
        {
          latitude: selectedCoords.latitude,
          longitude: selectedCoords.longitude,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08,
        },
        450
      );
    }
  }, [selectedCoords]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((e) => {
      const matchesCat = !selectedCategory || e.category === selectedCategory;
      const matchesQuery =
        q === '' ||
        e.title.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.locationName.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [events, selectedCategory, searchQuery]);

  const initialEvent = filteredEvents[0] || events[0];

  const onMarkerPress = (index: number) => {
    setActiveIndex(index);
    flatListRef.current?.scrollToIndex({ index, animated: true });
  };

  const handleRecenter = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        const { latitude, longitude } = pos.coords;
        mapRef.current?.animateToRegion(
          {
            latitude,
            longitude,
            latitudeDelta: 0.04,
            longitudeDelta: 0.04,
          },
          400
        );
        try {
          const places = await Location.reverseGeocodeAsync({ latitude, longitude });
          if (places?.[0]) {
            const p = places[0];
            const city = p.city || p.subregion || p.region;
            const country = p.country;
            if (city && country) {
              setSelectedLocation(`${city}, ${country}`, { latitude, longitude });
            }
          }
        } catch {
          // Ignore reverse geocode errors
        }
        return;
      }
    } catch {
      // Fallback to active event
    }

    const target = filteredEvents[activeIndex] || initialEvent;
    if (target) {
      mapRef.current?.animateToRegion(
        {
          latitude: target.latitude,
          longitude: target.longitude,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        },
        350
      );
      Alert.alert('Vị trí sự kiện', `Đang hiển thị vị trí: ${target.locationName}`);
    }
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: Array<{ index?: number | null; item: Event }> }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        const idx = viewableItems[0].index;
        setActiveIndex(idx);
        const ev = viewableItems[0].item;
        if (ev) {
          mapRef.current?.animateToRegion(
            {
              latitude: ev.latitude,
              longitude: ev.longitude,
              latitudeDelta: 0.04,
              longitudeDelta: 0.04,
            },
            350
          );
        }
      }
    }
  ).current;

  const getCategoryMeta = (catId: string) =>
    CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];

  const renderCard = ({ item }: { item: Event }) => {
    const isBookmarked = bookmarkedEventIds.includes(item.id);
    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.92}
        onPress={() => router.push(`/event/${item.id}` as any)}
      >
        <Image source={{ uri: item.image }} style={styles.cardImage} />
        <View style={styles.cardContent}>
          <View style={styles.cardTopRow}>
            <Text style={styles.cardDate}>
              {item.date} • {item.time}
            </Text>
            <TouchableOpacity
              onPress={() => toggleBookmark(item.id)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={18}
                color={isBookmarked ? Colors.coral : Colors.textSecondary}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <View style={styles.cardLocationRow}>
            <Ionicons name="location" size={14} color={Colors.textSecondary} />
            <Text style={styles.cardLocation} numberOfLines={1}>
              {item.location}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={{
          latitude: initialEvent.latitude,
          longitude: initialEvent.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {filteredEvents.map((event, index) => {
          const cat = getCategoryMeta(event.category);
          const isActive = index === activeIndex;
          return (
            <Marker
              key={event.id}
              coordinate={{ latitude: event.latitude, longitude: event.longitude }}
              onPress={() => onMarkerPress(index)}
            >
              <View style={[styles.markerOuter, isActive && styles.markerOuterActive]}>
                <View style={[styles.markerInner, { backgroundColor: cat.color }]}>
                  <Ionicons name={cat.icon as any} size={16} color={Colors.white} />
                </View>
              </View>
            </Marker>
          );
        })}
      </MapView>

      {/* Top Floating Search Bar + GPS Button (Figma 704:6470) */}
      <View style={[styles.topOverlay, { top: Math.max(insets.top + 8, 44) }]}>
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <TouchableOpacity onPress={() => router.back()} style={styles.searchBackBtn}>
              <Ionicons name="chevron-back" size={20} color={Colors.textPrimary} />
            </TouchableOpacity>
            <TextInput
              style={styles.searchInput}
              placeholder="Find for food or restaurant..."
              placeholderTextColor="#9D9FA0"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={18} color={Colors.textHint} />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity style={styles.gpsBtn} activeOpacity={0.85} onPress={handleRecenter}>
            <Ionicons name="locate" size={22} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* White Pill Category Chips (Figma 704:6470) */}
        <FlatList
          data={CATEGORIES}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
          renderItem={({ item }) => {
            const isSelected = selectedCategory === item.id;
            return (
              <TouchableOpacity
                style={[styles.categoryChip, isSelected && { backgroundColor: item.color }]}
                activeOpacity={0.85}
                onPress={() => setSelectedCategory(isSelected ? null : item.id)}
              >
                <Ionicons
                  name={item.icon as any}
                  size={16}
                  color={isSelected ? Colors.white : item.color}
                />
                <Text style={[styles.categoryChipText, isSelected && { color: Colors.white }]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Floating Circular Blue Filter Button (Figma 704:6470) */}
      <TouchableOpacity
        style={styles.floatingFilterBtn}
        activeOpacity={0.85}
        onPress={() => router.push('/filter' as any)}
      >
        <View style={styles.floatingFilterInner}>
          <Ionicons name="filter" size={18} color={Colors.white} />
        </View>
      </TouchableOpacity>

      {/* Bottom Event Card Carousel */}
      <View style={styles.carouselWrapper}>
        <FlatList
          ref={flatListRef}
          data={filteredEvents}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + 16}
          decelerationRate="fast"
          contentContainerStyle={styles.carouselContent}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
          renderItem={renderCard}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  map: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 12,
  },
  searchBox: {
    flex: 1,
    height: 51,
    borderRadius: 12,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    ...Shadow.md,
  },
  searchBackBtn: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  gpsBtn: {
    width: 51,
    height: 51,
    borderRadius: 12,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.md,
  },
  categoryRow: {
    paddingHorizontal: 20,
    gap: 10,
    paddingBottom: 6,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: BorderRadius.full,
    ...Shadow.sm,
  },
  categoryChipText: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: '#747688',
  },
  markerOuter: {
    padding: 5,
    backgroundColor: Colors.white,
    borderRadius: 12,
    ...Shadow.md,
  },
  markerOuterActive: {
    transform: [{ scale: 1.15 }],
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  markerInner: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingFilterBtn: {
    position: 'absolute',
    right: 20,
    bottom: 148,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.md,
  },
  floatingFilterInner: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carouselWrapper: {
    position: 'absolute',
    bottom: 22,
    left: 0,
    right: 0,
  },
  carouselContent: {
    paddingHorizontal: 20,
    gap: 16,
  },
  card: {
    width: CARD_WIDTH,
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 10,
    alignItems: 'center',
    ...Shadow.lg,
  },
  cardImage: {
    width: 79,
    height: 92,
    borderRadius: 10,
  },
  cardContent: {
    flex: 1,
    marginLeft: 14,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardDate: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Colors.primary,
  },
  cardTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Colors.textPrimary,
    marginBottom: 6,
    lineHeight: 20,
  },
  cardLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardLocation: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.textSecondary,
    flex: 1,
  },
});
