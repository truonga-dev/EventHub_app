/**
 * Search Screen — White Bar Style
 * Figma: Search- White Bar (node 704:6183)
 */
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../../constants/Colors';
import { Spacing, BorderRadius, Layout } from '../../../constants/Spacing';
import { FontFamily, FontSize } from '../../../constants/Typography';
import { Event } from '../../../constants/MockData';
import EventListItem from '../../../components/cards/EventListItem';
import { useEventStore } from '../../../constants/eventStore';

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const events = useEventStore((state) => state.events);
  const filters = useEventStore((state) => state.filters);
  const resetFilters = useEventStore((state) => state.resetFilters);

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.time !== null ||
    filters.minPrice > 0 ||
    filters.maxPrice < 200;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      const matchesQuery =
        q === '' ||
        e.title.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.locationName.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q);
      const matchesCategory =
        filters.categories.length === 0 || filters.categories.includes(e.category);
      const matchesPrice = e.price >= filters.minPrice && e.price <= filters.maxPrice;
      return matchesQuery && matchesCategory && matchesPrice;
    });
  }, [events, query, filters]);

  const renderResult = ({ item }: { item: Event }) => (
    <EventListItem
      item={item}
      onPress={() => router.push(`/event/${item.id}` as any)}
      showLocation={false}
      showBookmark={false}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top Title Header */}
        <View style={styles.topHeader}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Search</Text>
        </View>

        {/* White Search Bar + Blue Filters Pill (Figma 704:6183) */}
        <View style={styles.searchRow}>
          <Ionicons name="search-outline" size={24} color={Colors.primary} />
          <View style={styles.divider} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            placeholderTextColor={Colors.textHint}
            value={query}
            onChangeText={setQuery}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
              <Ionicons name="close-circle" size={18} color={Colors.textHint} />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.filterPill}
            activeOpacity={0.85}
            onPress={() => router.push('/filter' as any)}
          >
            <View style={styles.filterIconCircle}>
              <Ionicons name="filter" size={12} color={Colors.primary} />
            </View>
            <Text style={styles.filterPillText}>Filters</Text>
          </TouchableOpacity>
        </View>

        {/* Active Filters Indicator */}
        {hasActiveFilters && (
          <View style={styles.activeFilterBar}>
            <Text style={styles.activeFilterText}>
              Filters applied ({results.length} results)
            </Text>
            <TouchableOpacity onPress={resetFilters}>
              <Text style={styles.clearFilterText}>Reset</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Event Results List */}
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={renderResult}
          contentContainerStyle={styles.resultsList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={56} color={Colors.border} />
              <Text style={styles.emptyTitle}>No events found</Text>
              <Text style={styles.emptyText}>
                Try adjusting your search keywords or filters.
              </Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  container: {
    flex: 1,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPaddingH,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
    gap: Spacing.md,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.textPrimary,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPaddingH,
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  divider: {
    width: 1,
    height: 22,
    backgroundColor: 'rgba(86, 105, 255, 0.4)',
    marginHorizontal: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 18,
    color: Colors.textPrimary,
    paddingVertical: 4,
  },
  clearBtn: {
    paddingHorizontal: 6,
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    gap: 6,
  },
  filterIconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterPillText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.white,
  },
  activeFilterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: Layout.screenPaddingH,
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(86, 105, 255, 0.08)',
  },
  activeFilterText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.xs,
    color: Colors.primary,
  },
  clearFilterText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.xs,
    color: Colors.coral,
  },
  resultsList: {
    paddingHorizontal: Layout.screenPaddingH,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing['3xl'],
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
    marginTop: Spacing.md,
  },
  emptyText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
});
