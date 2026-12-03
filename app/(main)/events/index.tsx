/**
 * Events Screen — Upcoming / Past Events + Empty State + Calendar View
 * Figma: Empty Events (node 704:6055)
 */
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../../constants/Colors';
import { Spacing, BorderRadius, Layout, Shadow } from '../../../constants/Spacing';
import { FontFamily, FontSize } from '../../../constants/Typography';
import { useEventStore } from '../../../constants/eventStore';
import EventListItem from '../../../components/cards/EventListItem';
import { Event } from '../../../constants/MockData';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function EventsScreen() {
  const router = useRouter();
  const events = useEventStore((state) => state.events);
  const tickets = useEventStore((state) => state.tickets);

  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDay, setSelectedDay] = useState(10);
  const [currentMonthIdx, setCurrentMonthIdx] = useState(5); // June

  const bookedEvents = useMemo(() => {
    const bookedIds = new Set(tickets.map((t) => t.eventId));
    return events.filter((e) => bookedIds.has(e.id));
  }, [events, tickets]);

  const upcomingEvents = useMemo(() => {
    // Show booked events first if user booked any; otherwise show upcoming list when calendar is on, or empty state when toggled
    return bookedEvents;
  }, [bookedEvents]);

  const pastEvents = useMemo(() => events.slice(2, 5), [events]);

  const displayedEvents: Event[] = activeTab === 'upcoming' ? upcomingEvents : pastEvents;

  const handleMoreMenu = () => {
    Alert.alert('Events View', 'Choose display mode', [
      {
        text: showCalendar ? 'Switch to List View' : 'Switch to Calendar View',
        onPress: () => setShowCalendar((prev) => !prev),
      },
      { text: 'Browse All Events', onPress: () => router.push('/(main)/(home)/see-all' as any) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Events</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setShowCalendar((prev) => !prev)}
          >
            <Ionicons
              name={showCalendar ? 'list-outline' : 'calendar-outline'}
              size={22}
              color={Colors.textPrimary}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={handleMoreMenu}>
            <Ionicons name="ellipsis-vertical" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Segmented Control (Figma 704:6055) */}
      <View style={styles.segmentedTrack}>
        <TouchableOpacity
          style={[styles.segmentBtn, activeTab === 'upcoming' && styles.segmentBtnActive]}
          activeOpacity={0.85}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[styles.segmentText, activeTab === 'upcoming' && styles.segmentTextActive]}>
            UPCOMING
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.segmentBtn, activeTab === 'past' && styles.segmentBtnActive]}
          activeOpacity={0.85}
          onPress={() => setActiveTab('past')}
        >
          <Text style={[styles.segmentText, activeTab === 'past' && styles.segmentTextActive]}>
            PAST EVENTS
          </Text>
        </TouchableOpacity>
      </View>

      {/* Optional Calendar Strip */}
      {showCalendar && (
        <View style={styles.calendarCard}>
          <View style={styles.monthRow}>
            <TouchableOpacity
              onPress={() => setCurrentMonthIdx((m) => (m === 0 ? 11 : m - 1))}
            >
              <Ionicons name="chevron-back" size={20} color={Colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.monthTitle}>{MONTHS[currentMonthIdx]} 2026</Text>
            <TouchableOpacity
              onPress={() => setCurrentMonthIdx((m) => (m === 11 ? 0 : m + 1))}
            >
              <Ionicons name="chevron-forward" size={20} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dayStrip}>
            {Array.from({ length: 14 }, (_, i) => i + 5).map((day) => {
              const isSelected = day === selectedDay;
              return (
                <TouchableOpacity
                  key={day}
                  style={[styles.dayCell, isSelected && styles.dayCellActive]}
                  onPress={() => setSelectedDay(day)}
                >
                  <Text style={[styles.dayDow, isSelected && styles.dayTextActive]}>
                    {DAYS_OF_WEEK[day % 7]}
                  </Text>
                  <Text style={[styles.dayNum, isSelected && styles.dayTextActive]}>{day}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* List or Figma Empty Events State (node 704:6055) */}
      {displayedEvents.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIllustration}>
            <View style={styles.calendarIconBg}>
              <Ionicons name="calendar" size={82} color="#F0635A" />
              <View style={styles.clockBadge}>
                <Ionicons name="time" size={34} color={Colors.primary} />
              </View>
            </View>
          </View>
          <Text style={styles.emptyTitle}>
            {activeTab === 'upcoming' ? 'No Upcoming Event' : 'No Past Events'}
          </Text>
          <Text style={styles.emptySubtitle}>
            You haven't booked any upcoming events yet. Explore events near you and book your tickets!
          </Text>

          <TouchableOpacity
            style={styles.exploreCta}
            activeOpacity={0.9}
            onPress={() => router.push('/(main)/(home)/see-all' as any)}
          >
            <View style={{ width: 30 }} />
            <Text style={styles.exploreCtaText}>EXPLORE EVENTS</Text>
            <View style={styles.ctaArrowCircle}>
              <Ionicons name="arrow-forward" size={16} color={Colors.white} />
            </View>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={displayedEvents}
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
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPaddingH,
    paddingVertical: Spacing.md,
  },
  headerTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.textPrimary,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  iconBtn: {
    padding: 4,
  },
  segmentedTrack: {
    flexDirection: 'row',
    marginHorizontal: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    borderRadius: BorderRadius.full,
    padding: 5,
    marginBottom: Spacing.lg,
  },
  segmentBtn: {
    flex: 1,
    height: 36,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: {
    backgroundColor: Colors.white,
    ...Shadow.sm,
  },
  segmentText: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: '#9B9B9B',
  },
  segmentTextActive: {
    color: Colors.primary,
  },
  calendarCard: {
    marginHorizontal: Layout.screenPaddingH,
    marginBottom: Spacing.md,
    backgroundColor: '#F8F9FF',
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
  },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  monthTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  dayStrip: {
    gap: 8,
  },
  dayCell: {
    width: 44,
    height: 58,
    borderRadius: 12,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCellActive: {
    backgroundColor: Colors.primary,
  },
  dayDow: {
    fontFamily: FontFamily.regular,
    fontSize: 11,
    color: Colors.textSecondary,
  },
  dayNum: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Colors.textPrimary,
    marginTop: 2,
  },
  dayTextActive: {
    color: Colors.white,
  },
  listContent: {
    paddingHorizontal: Layout.screenPaddingH,
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
    paddingBottom: 40,
  },
  emptyIllustration: {
    marginBottom: Spacing.xl,
  },
  calendarIconBg: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: '#F6F8FF',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  clockBadge: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  emptyTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing['3xl'],
  },
  exploreCta: {
    width: '100%',
    height: 58,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    ...Shadow.lg,
  },
  exploreCtaText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.white,
    letterSpacing: 1,
  },
  ctaArrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#3D56F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
