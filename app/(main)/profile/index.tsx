/**
 * My Profile Screen
 * Figma: My Profile (node 704:6394)
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Colors } from '../../../constants/Colors';
import { Spacing, BorderRadius, Layout, Shadow } from '../../../constants/Spacing';
import { FontFamily, FontSize } from '../../../constants/Typography';
import { ALL_INTERESTS, useEventStore } from '../../../constants/eventStore';
import AppButton from '../../../components/common/AppButton';

export default function ProfileScreen() {
  const router = useRouter();
  const user = useEventStore((state) => state.user);
  const updateProfile = useEventStore((state) => state.updateProfile);
  const toggleInterest = useEventStore((state) => state.toggleInterest);
  const signOut = useEventStore((state) => state.signOut);
  const tickets = useEventStore((state) => state.tickets);
  const events = useEventStore((state) => state.events);
  const bookmarkedEventIds = useEventStore((state) => state.bookmarkedEventIds);

  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [interestModalVisible, setInterestModalVisible] = useState(false);
  const [draftName, setDraftName] = useState(user.name);
  const [draftAbout, setDraftAbout] = useState(user.about);
  const [draftAvatar, setDraftAvatar] = useState(user.avatar);

  const pickImageFromLibrary = async (applyImmediately: boolean) => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Chưa cấp quyền thư viện ảnh',
        'Vui lòng cho phép ứng dụng truy cập ảnh trong cài đặt thiết bị.'
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      const uri = result.assets[0].uri;
      setDraftAvatar(uri);
      if (applyImmediately) {
        updateProfile({ avatar: uri });
      }
    }
  };

  const takePhotoWithCamera = async (applyImmediately: boolean) => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Chưa cấp quyền Camera',
        'Vui lòng cho phép ứng dụng sử dụng camera trong cài đặt thiết bị.'
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      const uri = result.assets[0].uri;
      setDraftAvatar(uri);
      if (applyImmediately) {
        updateProfile({ avatar: uri });
      }
    }
  };

  const handleChangeAvatar = (applyImmediately: boolean) => {
    Alert.alert('Đổi ảnh đại diện', 'Chọn nguồn ảnh', [
      { text: 'Chọn từ thư viện', onPress: () => pickImageFromLibrary(applyImmediately) },
      { text: 'Chụp ảnh mới', onPress: () => takePhotoWithCamera(applyImmediately) },
      { text: 'Hủy', style: 'cancel' },
    ]);
  };

  const handleOpenEdit = () => {
    setDraftName(user.name);
    setDraftAbout(user.about);
    setDraftAvatar(user.avatar);
    setEditModalVisible(true);
  };

  const handleSaveProfile = () => {
    if (draftName.trim()) {
      updateProfile({
        name: draftName.trim(),
        about: draftAbout.trim(),
        avatar: draftAvatar,
      });
    }
    setEditModalVisible(false);
  };

  const getInterestColor = (label: string) =>
    ALL_INTERESTS.find((i) => i.label === label)?.color || Colors.primary;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity onPress={() => router.push('/settings' as any)} style={styles.iconBtn}>
            <Ionicons name="settings-outline" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* Avatar & Name */}
        <View style={styles.profileHeader}>
          <TouchableOpacity
            style={styles.avatarWrapper}
            activeOpacity={0.85}
            onPress={() => handleChangeAvatar(true)}
          >
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
            <View style={styles.cameraBadge}>
              <Ionicons name="camera" size={16} color={Colors.white} />
            </View>
          </TouchableOpacity>
          <View style={styles.nameRow}>
            <Text style={styles.userName}>{user.name}</Text>
            {user.isPro && (
              <View style={styles.proBadge}>
                <Text style={styles.proBadgeText}>PRO</Text>
              </View>
            )}
          </View>

          {/* Stats (Figma 704:6394) */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          {/* Edit Profile Outline Button (Figma 704:6394) */}
          <TouchableOpacity
            style={styles.editProfileBtn}
            activeOpacity={0.8}
            onPress={handleOpenEdit}
          >
            <Ionicons name="create-outline" size={20} color={Colors.primary} />
            <Text style={styles.editProfileText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* About Me */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.aboutText} numberOfLines={aboutExpanded ? undefined : 3}>
            {user.about}
          </Text>
          <TouchableOpacity
            style={styles.readMoreRow}
            onPress={() => setAboutExpanded((prev) => !prev)}
          >
            <Text style={styles.readMoreText}>
              {aboutExpanded ? 'Show Less' : 'Read More'}
            </Text>
            <Ionicons
              name={aboutExpanded ? 'chevron-up' : 'chevron-down'}
              size={14}
              color={Colors.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Interest Section with Colored Pills + CHANGE Button (Figma 704:6394) */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Interest</Text>
            <TouchableOpacity
              style={styles.changeBtn}
              activeOpacity={0.8}
              onPress={() => setInterestModalVisible(true)}
            >
              <Ionicons name="pencil" size={12} color={Colors.primary} />
              <Text style={styles.changeBtnText}>CHANGE</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.interestWrap}>
            {user.interests.map((interest) => (
              <View
                key={interest}
                style={[styles.interestPill, { backgroundColor: getInterestColor(interest) }]}
              >
                <Text style={styles.interestText}>{interest}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* My Tickets (Synced with TicketBookingModal) */}
        {tickets.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>My Booked Tickets ({tickets.length})</Text>
            {tickets.map((t) => {
              const ev = events.find((e) => e.id === t.eventId);
              if (!ev) return null;
              return (
                <TouchableOpacity
                  key={t.eventId}
                  style={styles.ticketCard}
                  onPress={() => router.push(`/qr-checkin?eventId=${ev.id}` as any)}
                >
                  <Image source={{ uri: ev.image }} style={styles.ticketThumb} />
                  <View style={styles.ticketInfo}>
                    <Text style={styles.ticketTitle} numberOfLines={1}>
                      {ev.title}
                    </Text>
                    <Text style={styles.ticketMeta}>
                      {t.quantity} ticket{t.quantity > 1 ? 's' : ''} •{' '}
                      {t.checkInStatus === 'checked_in'
                        ? 'Checked-in'
                        : t.checkInStatus === 'checked_out'
                          ? 'Checked-out'
                          : 'Tap for QR'}
                    </Text>
                  </View>
                  <Ionicons name="qr-code" size={20} color={Colors.primary} />
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* Quick Links */}
        <View style={styles.quickLinks}>
          <TouchableOpacity
            style={styles.optionRow}
            onPress={() => router.push('/qr-checkin' as any)}
          >
            <Ionicons name="qr-code-outline" size={20} color={Colors.primary} />
            <Text style={styles.optionLabel}>QR Check-in / Check-out</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textHint} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionRow}
            onPress={() => router.push('/bookmarks' as any)}
          >
            <Ionicons name="bookmark-outline" size={20} color={Colors.primary} />
            <Text style={styles.optionLabel}>
              Saved Bookmarks ({bookmarkedEventIds.length})
            </Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textHint} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionRow}
            onPress={() => router.push('/notifications' as any)}
          >
            <Ionicons name="notifications-outline" size={20} color={Colors.primary} />
            <Text style={styles.optionLabel}>Notifications</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textHint} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionRow}
            onPress={() => router.push('/help' as any)}
          >
            <Ionicons name="help-circle-outline" size={20} color={Colors.primary} />
            <Text style={styles.optionLabel}>Help & FAQs</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textHint} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.optionRow, styles.signOutRow]}
            onPress={() => {
              signOut();
              router.replace('/(auth)/sign-in' as any);
            }}
          >
            <Ionicons name="log-out-outline" size={20} color={Colors.coral} />
            <Text style={[styles.optionLabel, { color: Colors.coral }]}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setEditModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalBox}>
                <Text style={styles.modalTitle}>Edit Profile</Text>
                <TouchableOpacity
                  style={styles.modalAvatarRow}
                  activeOpacity={0.8}
                  onPress={() => handleChangeAvatar(false)}
                >
                  <Image source={{ uri: draftAvatar }} style={styles.modalAvatar} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.changePhotoTitle}>Change Profile Photo</Text>
                    <Text style={styles.changePhotoSub}>Chọn ảnh từ thư viện hoặc chụp mới</Text>
                  </View>
                  <Ionicons name="camera-outline" size={22} color={Colors.primary} />
                </TouchableOpacity>
                <Text style={styles.inputLabel}>Full Name</Text>
                <TextInput
                  style={styles.modalInput}
                  value={draftName}
                  onChangeText={setDraftName}
                  placeholder="Your name"
                />
                <Text style={styles.inputLabel}>About Me</Text>
                <TextInput
                  style={[styles.modalInput, styles.modalTextarea]}
                  value={draftAbout}
                  onChangeText={setDraftAbout}
                  multiline
                  placeholder="Tell others about yourself..."
                />
                <View style={styles.modalBtnRow}>
                  <TouchableOpacity
                    style={styles.modalCancelBtn}
                    onPress={() => setEditModalVisible(false)}
                  >
                    <Text style={styles.modalCancelText}>Cancel</Text>
                  </TouchableOpacity>
                  <AppButton title="SAVE" onPress={handleSaveProfile} style={{ flex: 1 }} />
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Change Interests Modal */}
      <Modal
        visible={interestModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setInterestModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setInterestModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalBox}>
                <Text style={styles.modalTitle}>Select Interests</Text>
                <View style={styles.interestWrap}>
                  {ALL_INTERESTS.map((item) => {
                    const active = user.interests.includes(item.label);
                    return (
                      <TouchableOpacity
                        key={item.label}
                        style={[
                          styles.interestPill,
                          active
                            ? { backgroundColor: item.color }
                            : styles.interestPillInactive,
                        ]}
                        onPress={() => toggleInterest(item.label)}
                      >
                        <Text
                          style={[
                            styles.interestText,
                            !active && { color: Colors.textSecondary },
                          ]}
                        >
                          {item.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                <AppButton
                  title="DONE"
                  onPress={() => setInterestModalVisible(false)}
                  style={{ marginTop: Spacing.xl }}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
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
  scrollContent: {
    paddingHorizontal: Layout.screenPaddingH,
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
  },
  headerTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.textPrimary,
  },
  iconBtn: {
    padding: 4,
  },
  profileHeader: {
    alignItems: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  cameraBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: Colors.white,
  },
  modalAvatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#F6F7FF',
    padding: 10,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
  },
  modalAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  changePhotoTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Colors.primary,
  },
  changePhotoSub: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: Spacing.md,
  },
  userName: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.textPrimary,
  },
  proBadge: {
    backgroundColor: '#00D7E5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  proBadgeText: {
    fontFamily: FontFamily.bold,
    fontSize: 10,
    color: Colors.white,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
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
  editProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 24,
    height: 50,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  editProfileText: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    color: Colors.primary,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  aboutText: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: '#3C3E56',
    lineHeight: 25,
  },
  readMoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  readMoreText: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.primary,
  },
  changeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(86, 105, 255, 0.1)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
  },
  changeBtnText: {
    fontFamily: FontFamily.medium,
    fontSize: 11,
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  interestWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  interestPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
  },
  interestPillInactive: {
    backgroundColor: Colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  interestText: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.white,
  },
  ticketCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadow.sm,
  },
  ticketThumb: {
    width: 48,
    height: 48,
    borderRadius: 10,
    marginRight: Spacing.md,
  },
  ticketInfo: {
    flex: 1,
  },
  ticketTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  ticketMeta: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    color: Colors.primary,
    marginTop: 2,
  },
  quickLinks: {
    marginTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingTop: Spacing.sm,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  signOutRow: {
    marginTop: Spacing.xs,
  },
  optionLabel: {
    flex: 1,
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  modalBox: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius['2xl'],
    padding: Spacing.xl,
    ...Shadow.lg,
  },
  modalTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  inputLabel: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  modalTextarea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  modalCancelBtn: {
    flex: 1,
    height: 52,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
    color: Colors.textSecondary,
  },
});
