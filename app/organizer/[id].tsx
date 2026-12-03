/**
 * Organizer Profile Screen — About / Event / Reviews Tabs
 * Figma: Organizer Profile (nodes 704:5541, 704:5277, 704:5138)
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { Spacing, Layout, BorderRadius } from '../../constants/Spacing';
import { FontFamily, FontSize } from '../../constants/Typography';
import EventListItem from '../../components/cards/EventListItem';
import { useEventStore } from '../../constants/eventStore';

const MOCK_REVIEWS = [
  {
    id: 'r1',
    author: 'Rocks Velkeinjen',
    avatar: 'https://i.pravatar.cc/150?img=32',
    date: '10 Feb',
    rating: 4,
    comment: 'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
  {
    id: 'r2',
    author: 'Angelina Zolly',
    avatar: 'https://i.pravatar.cc/150?img=45',
    date: '10 Feb',
    rating: 5,
    comment: 'Amazing organization and great atmosphere! Everything started right on time and the sound quality was top notch.',
  },
  {
    id: 'r3',
    author: 'Zenifero Bolex',
    avatar: 'https://i.pravatar.cc/150?img=12',
    date: '08 Feb',
    rating: 5,
    comment: 'Super friendly staff and well-curated lineup. Definitely attending their next concert.',
  },
];

export default function OrganizerProfileScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const events = useEventStore((state) => state.events);
  const followedOrganizers = useEventStore((state) => state.followedOrganizers);
  const toggleFollowOrganizer = useEventStore((state) => state.toggleFollowOrganizer);

  const event = events.find((e) => e.id === id) || events[0];
  const isFollowing = followedOrganizers.includes(event.organizer);

  const [activeTab, setActiveTab] = useState<'ABOUT' | 'EVENT' | 'REVIEWS'>('ABOUT');
  const [aboutExpanded, setAboutExpanded] = useState(false);

  const organizerEvents = events.filter((e) => e.organizer === event.organizer);
  const displayedEvents = organizerEvents.length > 0 ? organizerEvents : events.slice(0, 3);

  const handleMoreOptions = () => {
    Alert.alert(event.organizer, 'Organizer options', [
      {
        text: 'Share Profile',
        onPress: () =>
          Share.share({
            message: `Check out ${event.organizer} on EventHub!`,
          }),
      },
      {
        text: 'Report Organizer',
        style: 'destructive',
        onPress: () => Alert.alert('Reported', 'Thank you for your feedback.'),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleMoreOptions} style={styles.iconBtn}>
          <Ionicons name="ellipsis-vertical" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Avatar & Name */}
        <View style={styles.profileTop}>
          <Image source={{ uri: event.organizerAvatar }} style={styles.avatar} />
          <Text style={styles.name}>{event.organizer}</Text>

          {/* Stats (Figma 704:5541) */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>350</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{isFollowing ? 347 : 346}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          {/* Follow & Messages Buttons (Figma 704:5541) */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.followBtn, isFollowing && styles.followingBtn]}
              activeOpacity={0.85}
              onPress={() => toggleFollowOrganizer(event.organizer)}
            >
              <Ionicons
                name={isFollowing ? 'checkmark-outline' : 'person-add-outline'}
                size={20}
                color={Colors.white}
              />
              <Text style={styles.followBtnText}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.messageBtn}
              activeOpacity={0.85}
              onPress={() => router.push('/messages' as any)}
            >
              <Ionicons name="chatbubble-outline" size={20} color={Colors.primary} />
              <Text style={styles.messageBtnText}>Messages</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Underline Tabs: ABOUT / EVENT / REVIEWS */}
        <View style={styles.tabRow}>
          {(['ABOUT', 'EVENT', 'REVIEWS'] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={styles.tabBtn}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>{tab}</Text>
                {isActive && <View style={styles.tabUnderline} />}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Tab Content */}
        <View style={styles.tabBody}>
          {activeTab === 'ABOUT' && (
            <View>
              <Text style={styles.aboutText} numberOfLines={aboutExpanded ? undefined : 4}>
                Enjoy your favorite dishes and a lovely time with your friends and family. Food from local food trucks will be available for purchase. We host curated concerts, workshops, and community festivals across the city every month.
              </Text>
              <TouchableOpacity onPress={() => setAboutExpanded((prev) => !prev)}>
                <Text style={styles.readMoreText}>
                  {aboutExpanded ? 'Show Less' : 'Read More'}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {activeTab === 'EVENT' && (
            <View>
              {displayedEvents.map((ev) => (
                <EventListItem
                  key={ev.id}
                  item={ev}
                  onPress={() => router.push(`/event/${ev.id}` as any)}
                />
              ))}
            </View>
          )}

          {activeTab === 'REVIEWS' && (
            <View>
              {MOCK_REVIEWS.map((rev) => (
                <View key={rev.id} style={styles.reviewCard}>
                  <Image source={{ uri: rev.avatar }} style={styles.reviewAvatar} />
                  <View style={styles.reviewBody}>
                    <View style={styles.reviewTop}>
                      <Text style={styles.reviewAuthor}>{rev.author}</Text>
                      <Text style={styles.reviewDate}>{rev.date}</Text>
                    </View>
                    <View style={styles.starsRow}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Ionicons
                          key={i}
                          name={i < rev.rating ? 'star' : 'star-outline'}
                          size={15}
                          color="#FBBE47"
                        />
                      ))}
                    </View>
                    <Text style={styles.reviewComment}>{rev.comment}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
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
  iconBtn: {
    padding: 4,
  },
  scrollContent: {
    paddingHorizontal: Layout.screenPaddingH,
    paddingBottom: Spacing['3xl'],
  },
  profileTop: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: Spacing.md,
  },
  name: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  statValue: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  statLabel: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#DDDDDD',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
  },
  followBtn: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  followingBtn: {
    backgroundColor: '#3A4FCC',
  },
  followBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    color: Colors.white,
  },
  messageBtn: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  messageBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    color: Colors.primary,
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  tabBtn: {
    alignItems: 'center',
    paddingBottom: 10,
    minWidth: 72,
  },
  tabText: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Colors.textSecondary,
    letterSpacing: 0.5,
  },
  tabTextActive: {
    color: Colors.primary,
  },
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.primary,
  },
  tabBody: {
    marginTop: Spacing.xs,
  },
  aboutText: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: '#3C3E56',
    lineHeight: 25,
  },
  readMoreText: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Colors.primary,
    marginTop: 6,
  },
  reviewCard: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  reviewAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: Spacing.md,
  },
  reviewBody: {
    flex: 1,
  },
  reviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  reviewAuthor: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  reviewDate: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Colors.textSecondary,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 3,
    marginBottom: 8,
  },
  reviewComment: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: '#3C3E56',
    lineHeight: 22,
  },
});
