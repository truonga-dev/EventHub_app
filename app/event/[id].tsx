/**
 * Event Details Screen
 * Figma: Event Details (node 704:6664) + Share (node 704:4979)
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { Spacing, BorderRadius, Shadow } from '../../constants/Spacing';
import { FontFamily, FontSize } from '../../constants/Typography';
import { useEventStore } from '../../constants/eventStore';
import TicketBookingModal from '../../components/modals/TicketBookingModal';
import ShareModal from '../../components/modals/ShareModal';

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const events = useEventStore((state) => state.events);
  const event = events.find((e) => e.id === id) || events[0];

  const bookmarkedEventIds = useEventStore((state) => state.bookmarkedEventIds);
  const toggleBookmark = useEventStore((state) => state.toggleBookmark);
  const isBookmarked = bookmarkedEventIds.includes(event.id);

  const followedOrganizers = useEventStore((state) => state.followedOrganizers);
  const toggleFollowOrganizer = useEventStore((state) => state.toggleFollowOrganizer);
  const tickets = useEventStore((state) => state.tickets);
  const isFollowing = followedOrganizers.includes(event.organizer);
  const userTicket = tickets.find((t) => t.eventId === event.id);

  const [isBookingModalVisible, setIsBookingModalVisible] = useState(false);
  const [isShareModalVisible, setIsShareModalVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Hero Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: event.image }} style={styles.image} />
          <LinearGradient
            colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0)']}
            style={styles.topGradient}
          />

          {/* Top Bar */}
          <View style={[styles.headerBar, { paddingTop: Math.max(insets.top + 8, 44) }]}>
            <View style={styles.headerLeft}>
              <TouchableOpacity
                style={styles.backBtn}
                onPress={() => router.back()}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="arrow-back" size={24} color={Colors.white} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Event Details</Text>
            </View>

            <View style={styles.headerRight}>
              <TouchableOpacity
                style={styles.glassIconBtn}
                onPress={() => setIsShareModalVisible(true)}
              >
                <Ionicons name="share-social-outline" size={20} color={Colors.white} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.glassIconBtn}
                onPress={() => toggleBookmark(event.id)}
              >
                <Ionicons
                  name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                  size={20}
                  color={isBookmarked ? Colors.coral : Colors.white}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Floating "+20 Going" + "Invite" Pill (Figma 704:5012) */}
        <View style={styles.floatingInvitePill}>
          <View style={styles.goingLeft}>
            <View style={styles.avatarStack}>
              {event.attendees.slice(0, 3).map((uri, idx) => (
                <Image
                  key={`${event.id}-att-${idx}`}
                  source={{ uri }}
                  style={[styles.attendeeAvatar, { left: idx * 22, zIndex: 3 - idx }]}
                />
              ))}
            </View>
            <Text style={styles.goingText}>+{event.goingCount} Going</Text>
          </View>

          <TouchableOpacity
            style={styles.invitePillBtn}
            activeOpacity={0.85}
            onPress={() => router.push('/invite' as any)}
          >
            <Text style={styles.invitePillBtnText}>Invite</Text>
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={styles.contentWrapper}>
          <Text style={styles.title}>{event.title}</Text>

          {userTicket && (
            <TouchableOpacity
              style={styles.qrBanner}
              activeOpacity={0.85}
              onPress={() => router.push(`/qr-checkin?eventId=${event.id}` as any)}
            >
              <View style={styles.qrBannerIcon}>
                <Ionicons name="qr-code" size={22} color={Colors.white} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.qrBannerTitle}>
                  QR Check-in / Check-out ({userTicket.quantity} vé)
                </Text>
                <Text style={styles.qrBannerSub}>
                  {userTicket.checkInStatus === 'checked_in'
                    ? `Đã Check-in lúc ${userTicket.checkedInAt || ''} • Bấm để Check-out`
                    : userTicket.checkInStatus === 'checked_out'
                      ? `Đã Check-out lúc ${userTicket.checkedOutAt || ''}`
                      : 'Bấm để mở mã QR Check-in tại sự kiện'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.primary} />
            </TouchableOpacity>
          )}

          {/* Date Row */}
          <View style={styles.infoRow}>
            <View style={styles.iconBox}>
              <Ionicons name="calendar" size={24} color={Colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>{event.fullDate}</Text>
              <Text style={styles.infoSubtitle}>{event.fullTime}</Text>
            </View>
          </View>

          {/* Location Row */}
          <View style={styles.infoRow}>
            <View style={styles.iconBox}>
              <Ionicons name="location" size={24} color={Colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>{event.locationName}</Text>
              <Text style={styles.infoSubtitle}>{event.location}</Text>
            </View>
          </View>

          {/* Organizer Row */}
          <TouchableOpacity
            style={styles.infoRow}
            activeOpacity={0.8}
            onPress={() => router.push(`/organizer/${event.id}` as any)}
          >
            <Image source={{ uri: event.organizerAvatar }} style={styles.organizerAvatar} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>{event.organizer}</Text>
              <Text style={styles.infoSubtitle}>Organizer</Text>
            </View>
            <TouchableOpacity
              style={[styles.followButton, isFollowing && styles.followingButton]}
              onPress={() => toggleFollowOrganizer(event.organizer)}
            >
              <Text style={[styles.followButtonText, isFollowing && styles.followingButtonText]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>

          {/* About Event */}
          <Text style={styles.sectionTitle}>About Event</Text>
          <Text style={styles.description} numberOfLines={isExpanded ? undefined : 3}>
            {event.description}
          </Text>
          <TouchableOpacity onPress={() => setIsExpanded((prev) => !prev)}>
            <Text style={styles.readMoreText}>
              {isExpanded ? 'Show Less' : 'Read More...'}
            </Text>
          </TouchableOpacity>

          <View style={{ height: 110 }} />
        </View>
      </ScrollView>

      {/* Bottom Sticky CTA matching Figma "BUY TICKET $120 ->" */}
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.95)', '#FFFFFF']}
        style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom + 12, 24) }]}
      >
        <TouchableOpacity
          style={styles.buyCtaBtn}
          activeOpacity={0.9}
          onPress={() => setIsBookingModalVisible(true)}
        >
          <View style={{ width: 30 }} />
          <Text style={styles.buyCtaText}>
            {event.isFree ? 'GET FREE TICKET' : `BUY TICKET $${event.price}`}
          </Text>
          <View style={styles.ctaArrowCircle}>
            <Ionicons name="arrow-forward" size={16} color={Colors.white} />
          </View>
        </TouchableOpacity>
      </LinearGradient>

      <TicketBookingModal
        visible={isBookingModalVisible}
        onClose={() => setIsBookingModalVisible(false)}
        event={event}
      />

      <ShareModal
        visible={isShareModalVisible}
        onClose={() => setIsShareModalVisible(false)}
        event={event}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  imageContainer: {
    width: '100%',
    height: 244,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 110,
  },
  headerBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 22,
    color: Colors.white,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  glassIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingInvitePill: {
    marginTop: -30,
    marginHorizontal: 36,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FEFEFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    shadowColor: '#5A5A5A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 10,
    zIndex: 10,
  },
  goingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarStack: {
    width: 80,
    height: 34,
    position: 'relative',
  },
  attendeeAvatar: {
    position: 'absolute',
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  goingText: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: '#3F38DD',
    marginLeft: 6,
  },
  invitePillBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 7,
  },
  invitePillBtnText: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Colors.white,
  },
  contentWrapper: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
  },
  title: {
    fontFamily: FontFamily.medium,
    fontSize: 32,
    lineHeight: 42,
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
  },
  qrBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(86, 105, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(86, 105, 255, 0.25)',
    borderRadius: 14,
    padding: 12,
    marginBottom: Spacing.lg,
  },
  qrBannerIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrBannerTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Colors.primary,
  },
  qrBannerSub: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(86, 105, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  organizerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    marginRight: Spacing.md,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  infoSubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  followButton: {
    backgroundColor: 'rgba(86, 105, 255, 0.12)',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 7,
  },
  followingButton: {
    backgroundColor: Colors.primary,
  },
  followButtonText: {
    color: Colors.primary,
    fontFamily: FontFamily.medium,
    fontSize: 12,
  },
  followingButtonText: {
    color: Colors.white,
  },
  sectionTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    color: Colors.textPrimary,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  description: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: '#3C3E56',
    lineHeight: 26,
  },
  readMoreText: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Colors.primary,
    marginTop: 4,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 28,
    paddingHorizontal: 44,
  },
  buyCtaBtn: {
    height: 58,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    ...Shadow.lg,
  },
  buyCtaText: {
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
