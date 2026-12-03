/**
 * Notifications Screen — List & Empty State
 * Figma: Notification (node 704:4803) & Empty Notification (node 704:8271)
 */
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Spacing, BorderRadius, Layout } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';
import { NotificationItem, useEventStore } from '../constants/eventStore';

export default function NotificationsScreen() {
  const router = useRouter();
  const notifications = useEventStore((state) => state.notifications);
  const respondNotification = useEventStore((state) => state.respondNotification);
  const markAllNotificationsRead = useEventStore((state) => state.markAllNotificationsRead);
  const clearNotifications = useEventStore((state) => state.clearNotifications);
  const restoreSampleNotifications = useEventStore((state) => state.restoreSampleNotifications);

  const handleMoreMenu = () => {
    Alert.alert('Notification Options', 'Choose an action', [
      { text: 'Mark all as read', onPress: markAllNotificationsRead },
      {
        text: 'Clear all notifications',
        style: 'destructive',
        onPress: clearNotifications,
      },
      ...(notifications.length === 0
        ? [{ text: 'Restore sample notifications', onPress: restoreSampleNotifications }]
        : []),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const renderNotification = ({ item }: { item: NotificationItem }) => (
    <View style={styles.notificationItem}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.content}>
        <View style={styles.topLine}>
          <Text style={styles.text} numberOfLines={2}>
            <Text style={styles.userName}>{item.user} </Text>
            {item.action}
          </Text>
          <Text style={styles.timeText}>{item.time}</Text>
        </View>

        {item.type === 'invite' && item.status === 'pending' && (
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.rejectBtn}
              onPress={() => respondNotification(item.id, 'rejected')}
            >
              <Text style={styles.rejectBtnText}>Reject</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.acceptBtn}
              onPress={() => respondNotification(item.id, 'accepted')}
            >
              <Text style={styles.acceptBtnText}>Accept</Text>
            </TouchableOpacity>
          </View>
        )}

        {item.type === 'invite' && item.status && item.status !== 'pending' && (
          <View style={styles.statusPill}>
            <Ionicons
              name={item.status === 'accepted' ? 'checkmark-circle' : 'close-circle'}
              size={14}
              color={item.status === 'accepted' ? Colors.green : Colors.coral}
            />
            <Text
              style={[
                styles.statusText,
                { color: item.status === 'accepted' ? Colors.green : Colors.coral },
              ]}
            >
              {item.status === 'accepted' ? 'Invitation Accepted' : 'Invitation Declined'}
            </Text>
          </View>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
            <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notification</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn} onPress={handleMoreMenu}>
          <Ionicons name="ellipsis-vertical" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {notifications.length === 0 ? (
        /* Figma: Empty Notification (node 704:8271) */
        <View style={styles.emptyState}>
          <View style={styles.emptyBellBox}>
            <Ionicons name="notifications-outline" size={88} color="#E6E9FF" />
            <View style={styles.zeroBadge}>
              <Text style={styles.zeroBadgeText}>0</Text>
            </View>
          </View>
          <Text style={styles.emptyTitle}>No Notifications!</Text>
          <Text style={styles.emptySubtitle}>
            You're all caught up. We'll notify you when there are new invites or updates.
          </Text>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderNotification}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconBtn: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.textPrimary,
  },
  listContent: {
    paddingHorizontal: Layout.screenPaddingH,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing['3xl'],
  },
  notificationItem: {
    flexDirection: 'row',
    marginBottom: 22,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginRight: 14,
  },
  content: {
    flex: 1,
  },
  topLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  text: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: '#3C3E56',
    lineHeight: 21,
  },
  userName: {
    fontFamily: FontFamily.semiBold,
    color: Colors.textPrimary,
  },
  timeText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  rejectBtn: {
    width: 95,
    height: 36,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: '#706D6D',
  },
  acceptBtn: {
    width: 95,
    height: 36,
    borderRadius: 6,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.white,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  statusText: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing['2xl'],
    paddingBottom: 60,
  },
  emptyBellBox: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#F8F9FF',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: Spacing.xl,
  },
  zeroBadge: {
    position: 'absolute',
    right: 22,
    bottom: 24,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zeroBadgeText: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Colors.white,
  },
  emptyTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    color: '#344B67',
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: '#747688',
    textAlign: 'center',
    lineHeight: 24,
  },
});
