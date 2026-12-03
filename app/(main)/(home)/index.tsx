/**
 * Home Screen — Main Explore Tab
 * Figma: Home (node 704:6768) / Menu White (node 704:4885)
 */
import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
  RefreshControl,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../../constants/Colors';
import { Spacing, BorderRadius, Layout, Shadow } from '../../../constants/Spacing';
import { FontFamily, FontSize } from '../../../constants/Typography';
import { CATEGORIES, Event } from '../../../constants/MockData';
import EventListItem from '../../../components/cards/EventListItem';
import DrawerMenu from '../../../components/common/DrawerMenu';
import LocationPickerModal from '../../../components/modals/LocationPickerModal';
import { useEventStore } from '../../../constants/eventStore';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.64;

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [onlySelectedCity, setOnlySelectedCity] = useState(true);

  const events = useEventStore((state) => state.events);
  const bookmarkedEventIds = useEventStore((state) => state.bookmarkedEventIds);
  const toggleBookmark = useEventStore((state) => state.toggleBookmark);
  const filters = useEventStore((state) => state.filters);
  const selectedLocation = useEventStore((state) => state.selectedLocation);
  const setSelectedLocation = useEventStore((state) => state.setSelectedLocation);
  const notifications = useEventStore((state) => state.notifications);

  const hasUnreadNotifications = notifications.some((n) => !n.read);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  const filteredEvents = useMemo(() => {
    const cityKeyword = selectedLocation.split(',')[0].trim().toLowerCase();

    const baseFiltered = events.filter((e) => {
      const matchesHomeCategory = activeCategory === 'all' || e.category === activeCategory;
      const matchesFilterCategories =
        filters.categories.length === 0 || filters.categories.includes(e.category);
      const matchesPrice = e.price >= filters.minPrice && e.price <= filters.maxPrice;
      return matchesHomeCategory && matchesFilterCategories && matchesPrice;
    });

    const inCity = baseFiltered.filter(
      (e) =>
        (e.city && e.city.toLowerCase().includes(cityKeyword)) ||
        e.location.toLowerCase().includes(cityKeyword)
    );

    if (onlySelectedCity && inCity.length > 0) {
      return inCity;
    }

    // Otherwise show city matches first followed by other events
    const others = baseFiltered.filter((e) => !inCity.includes(e));
    return [...inCity, ...others];
  }, [events, activeCategory, filters, selectedLocation, onlySelectedCity]);

  const activeFilterCount =
    filters.categories.length +
    (filters.time ? 1 : 0) +
    (filters.minPrice > 0 || filters.maxPrice < 200 ? 1 : 0);

  // ─── Event Card (Upcoming) ───────────────────────────────────────
  const renderEventCard = ({ item }: { item: Event }) => {
    const isBookmarked = bookmarkedEventIds.includes(item.id);
    const dateParts = item.date.split(' ');
    const monthText = (dateParts[0] || 'JUN').toUpperCase();
    const dayText = dateParts[1] || '10';

    return (
      <TouchableOpacity
        style={styles.eventCard}
        activeOpacity={0.9}
        onPress={() => router.push(`/event/${item.id}` as any)}
      >
        <View style={styles.cardImageWrapper}>
          <Image source={{ uri: item.image }} style={styles.eventCardImage} />

          {/* Date Badge */}
          <View style={styles.dateBadge}>
            <Text style={styles.dateBadgeDay}>{dayText}</Text>
            <Text style={styles.dateBadgeMonth}>{monthText}</Text>
          </View>

          {/* Bookmark */}
          <TouchableOpacity
            style={styles.bookmarkBtn}
            onPress={() => toggleBookmark(item.id)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={16}
              color={isBookmarked ? Colors.coral : Colors.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Info */}
        <View style={styles.eventCardInfo}>
          <Text style={styles.eventCardTitle} numberOfLines={1}>
            {item.title}
          </Text>

          {/* Attendees */}
          <View style={styles.attendeeRow}>
            <View style={styles.avatarGroup}>
              {item.attendees.slice(0, 3).map((avatarUri, idx) => (
                <Image
                  key={`${item.id}-av-${idx}`}
                  source={{ uri: avatarUri }}
                  style={[styles.avatar, { left: idx * 15, zIndex: 3 - idx }]}
                />
              ))}
            </View>
            <Text style={styles.goingText}>+{item.goingCount} Going</Text>
          </View>

          <View style={styles.eventCardMeta}>
            <Ionicons name="location" size={14} color={Colors.textHint} />
            <Text style={styles.eventCardLocation} numberOfLines={1}>
              {item.location}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderNearbyItem = ({ item }: { item: Event }) => (
    <EventListItem item={item} onPress={() => router.push(`/event/${item.id}` as any)} />
  );

  return (
    <View style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} />
        }
      >
        {/* ── Purple Header ─────────────────────────────── */}
        <View style={[styles.header, { paddingTop: Math.max(insets.top + Spacing.sm, 44) }]}>
          <View style={styles.headerTopRow}>
            <TouchableOpacity style={styles.menuBtn} onPress={() => setIsDrawerOpen(true)}>
              <Ionicons name="menu-outline" size={28} color={Colors.white} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.locationPicker}
              activeOpacity={0.8}
              onPress={() => setIsLocationModalOpen(true)}
            >
              <View style={styles.locationLabelRow}>
                <Text style={styles.locationLabel}>Current Location</Text>
                <Ionicons name="caret-down" size={11} color={Colors.white} style={{ marginLeft: 4 }} />
              </View>
              <Text style={styles.locationText}>{selectedLocation}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.notifBtn}
              onPress={() => router.push('/notifications' as any)}
            >
              <Ionicons name="notifications-outline" size={21} color={Colors.white} />
              {hasUnreadNotifications && <View style={styles.notifBadge} />}
            </TouchableOpacity>
          </View>

          {/* ── Search Bar ──────────────────────────── */}
          <View style={styles.searchBar}>
            <TouchableOpacity
              style={styles.searchTapArea}
              onPress={() => router.push('/(main)/(home)/search' as any)}
              activeOpacity={0.8}
            >
              <Ionicons name="search-outline" size={22} color={Colors.white} />
              <View style={styles.dividerLineVertical} />
              <Text style={styles.searchPlaceholder}>Search...</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.filterBtn}
              onPress={() => router.push('/filter' as any)}
              activeOpacity={0.85}
            >
              <View style={styles.filterIconCircle}>
                <Ionicons name="filter" size={12} color="#4A43EC" />
              </View>
              <Text style={styles.filterBtnText}>
                Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Overlapping Categories ──────────────────── */}
        <View style={styles.categoriesContainer}>
          <FlatList
            data={[{ id: 'all', label: 'All', icon: 'apps', color: '#5669FF' }, ...CATEGORIES]}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
            renderItem={({ item }) => {
              const isSelected = activeCategory === item.id;
              return (
                <TouchableOpacity
                  style={[
                    styles.categoryPill,
                    { backgroundColor: item.color },
                    isSelected && styles.categoryPillActive,
                  ]}
                  activeOpacity={0.85}
                  onPress={() => setActiveCategory(isSelected && item.id !== 'all' ? 'all' : item.id)}
                >
                  <Ionicons name={item.icon as any} size={16} color={Colors.white} />
                  <Text style={styles.categoryLabel}>{item.label}</Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        <View style={styles.content}>
          {/* ── Upcoming Events ─────────────────────── */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <TouchableOpacity
              style={styles.seeAllRow}
              onPress={() => router.push('/(main)/(home)/see-all' as any)}
            >
              <Text style={styles.seeAll}>See All</Text>
              <Ionicons name="caret-forward" size={11} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {filteredEvents.length > 0 ? (
            <FlatList
              data={filteredEvents.slice(0, 5)}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.eventCardList}
              renderItem={renderEventCard}
            />
          ) : (
            <View style={styles.emptyCategoryBox}>
              <Ionicons name="calendar-outline" size={32} color={Colors.textHint} />
              <Text style={styles.emptyCategoryText}>No events match your current filter</Text>
            </View>
          )}

          {/* ── Invite Banner ────────────────────────── */}
          <View style={styles.inviteBanner}>
            <View style={styles.inviteContent}>
              <Text style={styles.inviteTitle}>Invite your friends</Text>
              <Text style={styles.inviteSubtitle}>Get $20 for ticket</Text>
              <TouchableOpacity
                style={styles.inviteBtn}
                activeOpacity={0.85}
                onPress={() => router.push('/invite' as any)}
              >
                <Text style={styles.inviteBtnText}>INVITE</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.inviteGraphic}>
              <View style={styles.giftBoxCircle}>
                <Ionicons name="gift" size={44} color="#5669FF" />
              </View>
            </View>
          </View>

          {/* ── Nearby You ──────────────────────────── */}
          <View style={styles.sectionHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={styles.sectionTitle}>Nearby You</Text>
              <TouchableOpacity
                onPress={() => setOnlySelectedCity((prev) => !prev)}
                style={{
                  backgroundColor: 'rgba(86, 105, 255, 0.1)',
                  paddingHorizontal: 10,
                  paddingVertical: 3,
                  borderRadius: 12,
                }}
              >
                <Text style={{ fontFamily: FontFamily.medium, fontSize: 11, color: Colors.primary }}>
                  {onlySelectedCity ? selectedLocation.split(',')[0] : 'All Cities'}
                </Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.seeAllRow}
              onPress={() => router.push('/(main)/(home)/see-all' as any)}
            >
              <Text style={styles.seeAll}>See All</Text>
              <Ionicons name="caret-forward" size={11} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <FlatList
            data={filteredEvents}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={renderNearbyItem}
          />
        </View>
      </ScrollView>

      {/* ── Location Picker Modal (GPS + Search) ── */}
      <LocationPickerModal
        visible={isLocationModalOpen}
        currentLocation={selectedLocation}
        onClose={() => setIsLocationModalOpen(false)}
        onSelect={(payload) => {
          setSelectedLocation(
            payload.label,
            payload.latitude != null && payload.longitude != null
              ? { latitude: payload.latitude, longitude: payload.longitude }
              : undefined
          );
        }}
      />

      {/* ── Drawer Menu ─────────────────────────── */}
      <DrawerMenu visible={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    width: '100%',
    paddingHorizontal: Layout.screenPaddingH,
    paddingBottom: 38,
    backgroundColor: '#4A43EC',
    borderBottomLeftRadius: 33,
    borderBottomRightRadius: 33,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  menuBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  locationPicker: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    opacity: 0.75,
  },
  locationLabel: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    color: Colors.white,
  },
  locationText: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Colors.white,
    marginTop: 2,
  },
  notifBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00F8FF',
    borderWidth: 1.5,
    borderColor: '#4A43EC',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  searchTapArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dividerLineVertical: {
    width: 1,
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    marginHorizontal: 2,
  },
  searchPlaceholder: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5D56F3',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    gap: 6,
  },
  filterIconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.white,
  },
  categoriesContainer: {
    marginTop: -22,
    zIndex: 10,
  },
  categoryList: {
    paddingHorizontal: Layout.screenPaddingH,
    paddingVertical: 6,
    gap: 11,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: BorderRadius.full,
    ...Shadow.sm,
  },
  categoryPillActive: {
    borderWidth: 2,
    borderColor: Colors.textPrimary,
  },
  categoryLabel: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Colors.white,
  },
  content: {
    paddingHorizontal: Layout.screenPaddingH,
    paddingBottom: Spacing['3xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 18,
    color: Colors.textPrimary,
  },
  seeAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAll: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  eventCardList: {
    gap: Spacing.md,
    paddingBottom: Spacing.sm,
    paddingRight: Spacing.sm,
  },
  eventCard: {
    width: CARD_WIDTH,
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 9,
    ...Shadow.md,
  },
  cardImageWrapper: {
    position: 'relative',
  },
  eventCardImage: {
    width: '100%',
    height: 131,
    borderRadius: 12,
  },
  dateBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: 'center',
  },
  dateBadgeDay: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Colors.coral,
    lineHeight: 19,
  },
  dateBadgeMonth: {
    fontFamily: FontFamily.medium,
    fontSize: 10,
    color: Colors.coral,
  },
  bookmarkBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 7,
    backgroundColor: 'rgba(255,255,255,0.88)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventCardInfo: {
    paddingTop: 12,
    paddingHorizontal: 6,
    paddingBottom: 6,
  },
  eventCardTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  attendeeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarGroup: {
    width: 56,
    height: 24,
    position: 'relative',
  },
  avatar: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  goingText: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: '#3F38DD',
    marginLeft: 6,
  },
  eventCardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  eventCardLocation: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Colors.textSecondary,
    flex: 1,
  },
  emptyCategoryBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing['2xl'],
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: BorderRadius.xl,
    gap: Spacing.sm,
  },
  emptyCategoryText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  inviteBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 248, 255, 0.16)',
    borderRadius: 14,
    padding: 18,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xs,
    position: 'relative',
    overflow: 'hidden',
  },
  inviteContent: {
    flex: 1,
    zIndex: 2,
  },
  inviteTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 18,
    color: Colors.textPrimary,
  },
  inviteSubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: '#484D70',
    marginTop: 4,
    marginBottom: 14,
  },
  inviteBtn: {
    backgroundColor: '#00F8FF',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  inviteBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Colors.white,
    letterSpacing: 0.5,
  },
  inviteGraphic: {
    position: 'absolute',
    right: -12,
    bottom: -16,
  },
  giftBoxCircle: {
    width: 112,
    height: 112,
    backgroundColor: '#FFCF50',
    borderRadius: 56,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '12deg' }],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  locationModal: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius['2xl'],
    padding: Spacing.xl,
    ...Shadow.lg,
  },
  locationModalTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  locationOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: BorderRadius.md,
    gap: 10,
  },
  locationOptionActive: {
    backgroundColor: 'rgba(86, 105, 255, 0.08)',
  },
  locationOptionText: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  locationOptionTextActive: {
    fontFamily: FontFamily.semiBold,
    color: Colors.primary,
  },
});
