/**
 * Custom Side Drawer Navigation Menu
 * Figma: Menu White (node 704:4885)
 */
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Animated,
  Dimensions,
  Image,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { Spacing, BorderRadius } from '../../constants/Spacing';
import { FontFamily, FontSize } from '../../constants/Typography';
import { useEventStore } from '../../constants/eventStore';

const { width } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.72;

interface DrawerMenuProps {
  visible: boolean;
  onClose: () => void;
}

const MENU_ITEMS = [
  { id: 'profile', label: 'My Profile', icon: 'person-outline', route: '/(main)/profile' },
  { id: 'qr', label: 'QR Check-in', icon: 'qr-code-outline', route: '/qr-checkin' },
  { id: 'message', label: 'Message', icon: 'chatbubble-outline', route: '/messages', badge: 3 },
  { id: 'calendar', label: 'Calendar', icon: 'calendar-outline', route: '/(main)/events' },
  { id: 'bookmark', label: 'Bookmark', icon: 'bookmark-outline', route: '/bookmarks' },
  { id: 'contact', label: 'Contact Us', icon: 'mail-outline', route: '/contact' },
  { id: 'settings', label: 'Settings', icon: 'settings-outline', route: '/settings' },
  { id: 'help', label: 'Helps & FAQs', icon: 'help-circle-outline', route: '/help' },
  { id: 'signout', label: 'Sign Out', icon: 'log-out-outline', route: '/(auth)/sign-in' },
];

export default function DrawerMenu({ visible, onClose }: DrawerMenuProps) {
  const router = useRouter();
  const user = useEventStore((state) => state.user);
  const upgradePro = useEventStore((state) => state.upgradePro);
  const signOut = useEventStore((state) => state.signOut);
  const conversations = useEventStore((state) => state.conversations);
  const unreadMessagesCount = conversations.reduce((sum, c) => sum + c.unread, 0);
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -DRAWER_WIDTH,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, fadeAnim, slideAnim]);

  const handleNavigation = (route: string, isSignOut?: boolean) => {
    onClose();
    setTimeout(() => {
      if (isSignOut) {
        signOut();
        router.replace(route as any);
      } else {
        router.push(route as any);
      }
    }, 200);
  };

  const handleUpgradePro = () => {
    if (user.isPro) {
      Alert.alert('EventHub Pro', 'You are already an EventHub Pro member!');
      return;
    }
    Alert.alert(
      'Upgrade to EventHub Pro',
      'Unlock priority ticket access, zero booking fees, and exclusive VIP events.',
      [
        { text: 'Not Now', style: 'cancel' },
        {
          text: 'Upgrade Now',
          onPress: () => {
            upgradePro();
            Alert.alert('Welcome to Pro!', 'Your account has been upgraded to EventHub Pro.');
          },
        },
      ]
    );
  };

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <TouchableWithoutFeedback onPress={onClose}>
          <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]} />
        </TouchableWithoutFeedback>

        <Animated.View style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}>
          <SafeAreaView style={styles.safeArea}>
            {/* User Header */}
            <TouchableOpacity
              style={styles.header}
              activeOpacity={0.8}
              onPress={() => handleNavigation('/(main)/profile')}
            >
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
              <Text style={styles.name}>{user.name}</Text>
            </TouchableOpacity>

            {/* Menu List */}
            <View style={styles.menuList}>
              {MENU_ITEMS.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.menuItem}
                  activeOpacity={0.7}
                  onPress={() => handleNavigation(item.route, item.id === 'signout')}
                >
                  <View style={styles.iconWrapper}>
                    <Ionicons name={item.icon as any} size={22} color="#767676" />
                    {item.id === 'message' && unreadMessagesCount > 0 ? (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{unreadMessagesCount}</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Upgrade Pro Button */}
            <View style={styles.footer}>
              <TouchableOpacity
                style={styles.upgradeBtn}
                activeOpacity={0.8}
                onPress={handleUpgradePro}
              >
                <Ionicons name="diamond" size={18} color="#00D7E5" />
                <Text style={styles.upgradeText}>
                  {user.isPro ? 'Pro Member' : 'Upgrade Pro'}
                </Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(18, 13, 38, 0.35)',
  },
  drawer: {
    width: DRAWER_WIDTH,
    height: '100%',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 16,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    marginTop: Spacing.md,
    marginBottom: Spacing['2xl'],
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: Spacing.md,
  },
  name: {
    fontFamily: FontFamily.semiBold,
    fontSize: 19,
    color: Colors.textPrimary,
  },
  menuList: {
    flex: 1,
    gap: Spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: 4,
  },
  iconWrapper: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -4,
    backgroundColor: Colors.orange,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    fontFamily: FontFamily.bold,
    fontSize: 10,
    color: Colors.white,
  },
  menuLabel: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.md,
    color: Colors.textPrimary,
  },
  footer: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  upgradeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 248, 255, 0.16)',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
    alignSelf: 'flex-start',
  },
  upgradeText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
    color: '#00D7E5',
  },
});
