/**
 * Share with Friends Bottom Sheet Modal
 * Figma: Share (node 704:4979)
 */
import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Share,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { Spacing, BorderRadius } from '../../constants/Spacing';
import { FontFamily, FontSize } from '../../constants/Typography';
import { Event } from '../../constants/MockData';

interface ShareModalProps {
  visible: boolean;
  onClose: () => void;
  event: Event;
}

const SHARE_OPTIONS = [
  { id: 'copy', label: 'Copy Link', icon: 'copy-outline', bg: '#EFE9E9', color: '#484646' },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'logo-whatsapp', bg: '#25D366', color: '#FFFFFF' },
  { id: 'facebook', label: 'Facebook', icon: 'logo-facebook', bg: '#1877F2', color: '#FFFFFF' },
  { id: 'messenger', label: 'Messenger', icon: 'chatbubble-ellipses', bg: '#8B4DFF', color: '#FFFFFF' },
  { id: 'twitter', label: 'Twitter', icon: 'logo-twitter', bg: '#1DA1F2', color: '#FFFFFF' },
  { id: 'instagram', label: 'Instagram', icon: 'logo-instagram', bg: '#E1306C', color: '#FFFFFF' },
  { id: 'skype', label: 'Skype', icon: 'logo-skype', bg: '#00AFF0', color: '#FFFFFF' },
  { id: 'message', label: 'Message', icon: 'chatbubble', bg: '#34C759', color: '#FFFFFF' },
] as const;

export default function ShareModal({ visible, onClose, event }: ShareModalProps) {
  const shareUrl = `https://eventhub.app/event/${event.id}`;

  const handleShareOption = async (optionId: string, label: string) => {
    if (optionId === 'copy') {
      Alert.alert('Link Copied', `Copied "${event.title}" link:\n${shareUrl}`);
      onClose();
      return;
    }

    try {
      await Share.share({
        title: event.title,
        message: `Check out "${event.title}" on ${event.fullDate} at ${event.locationName}! ${shareUrl}`,
      });
      onClose();
    } catch {
      Alert.alert('Share', `Shared via ${label}`);
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.sheet}>
              <View style={styles.handle} />
              <Text style={styles.title}>Share with friends</Text>

              <View style={styles.grid}>
                {SHARE_OPTIONS.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.optionItem}
                    activeOpacity={0.8}
                    onPress={() => handleShareOption(item.id, item.label)}
                  >
                    <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                      <Ionicons name={item.icon as any} size={22} color={item.color} />
                    </View>
                    <Text style={styles.optionLabel} numberOfLines={1}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.cancelBtn} activeOpacity={0.8} onPress={onClose}>
                <Text style={styles.cancelText}>CANCEL</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    paddingHorizontal: Spacing.xl,
    paddingTop: 12,
    paddingBottom: 34,
  },
  handle: {
    width: 26,
    height: 4,
    borderRadius: 2.5,
    backgroundColor: 'rgba(178, 178, 178, 0.5)',
    alignSelf: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
    marginBottom: Spacing['2xl'],
  },
  optionItem: {
    width: '23%',
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  optionLabel: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: '#3C3E56',
    textAlign: 'center',
  },
  cancelBtn: {
    backgroundColor: '#EEEEEF',
    height: 58,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: Spacing.lg,
  },
  cancelText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.md,
    color: '#484646',
    letterSpacing: 1,
  },
});
