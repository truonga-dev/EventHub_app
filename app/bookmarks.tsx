/**
 * Bookmarks Screen — Saved Events synced with useEventStore
 */
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Spacing, Layout, Shadow } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';
import { useEventStore } from '../constants/eventStore';
import EventListItem from '../components/cards/EventListItem';

export default function BookmarksScreen() {
  const router = useRouter();
  const events = useEventStore((state) => state.events);
  const bookmarkedEventIds = useEventStore((state) => state.bookmarkedEventIds);

  const savedEvents = events.filter((e) => bookmarkedEventIds.includes(e.id));

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Bookmarks</Text>
      </View>

      {savedEvents.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIconCircle}>
            <Ionicons name="bookmark-outline" size={56} color={Colors.primary} />
          </View>
          <Text style={styles.emptyTitle}>No Saved Events</Text>
          <Text style={styles.emptySubtitle}>
            Tap the bookmark icon on any event to save it here for quick access.
          </Text>
          <TouchableOpacity
            style={styles.ctaBtn}
            onPress={() => router.push('/(main)/(home)/see-all' as any)}
          >
            <Text style={styles.ctaText}>EXPLORE EVENTS</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={savedEvents}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <EventListItem item={item} onPress={() => router.push(`/event/${item.id}` as any)} />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPaddingH,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  iconBtn: { padding: 4 },
  title: { fontFamily: FontFamily.medium, fontSize: 24, color: Colors.textPrimary },
  listContent: { paddingHorizontal: Layout.screenPaddingH, paddingBottom: Spacing['3xl'] },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
  },
  emptyIconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(86, 105, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  emptyTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 22,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  ctaBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 28,
    paddingVertical: 15,
    borderRadius: 14,
    ...Shadow.md,
  },
  ctaText: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Colors.white,
    letterSpacing: 1,
  },
});
