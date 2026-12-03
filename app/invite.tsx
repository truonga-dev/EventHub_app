/**
 * Invite Friend Screen
 * Figma: Invite Friend v1 (node 704:5643)
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Spacing, BorderRadius, Layout, Shadow } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';

const MOCK_CONTACTS = [
  { id: '1', name: 'Alex Lee', followers: '2k Followers', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: '2', name: 'Micheal Ulasi', followers: '56 Followers', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: '3', name: 'Cristofer', followers: '300 Followers', avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: '4', name: 'David Silbia', followers: '5k Followers', avatar: 'https://i.pravatar.cc/150?img=4' },
  { id: '5', name: 'Ashfak Sayem', followers: '402 Followers', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: '6', name: 'Rocks Velkeinjen', followers: '893 Followers', avatar: 'https://i.pravatar.cc/150?img=6' },
  { id: '7', name: 'Roman Kutepov', followers: '225 Followers', avatar: 'https://i.pravatar.cc/150?img=7' },
  { id: '8', name: 'Cristofer Nolan', followers: '322 Followers', avatar: 'https://i.pravatar.cc/150?img=8' },
  { id: '9', name: 'Zenifero Bolex', followers: '2k Followers', avatar: 'https://i.pravatar.cc/150?img=9' },
];

export default function InviteFriendsScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(['1', '3', '5', '7']);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredContacts = MOCK_CONTACTS.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSendInvites = () => {
    if (selectedIds.length === 0) {
      Alert.alert('Select Friends', 'Please select at least one friend to invite.');
      return;
    }
    Alert.alert(
      'Invitations Sent!',
      `Sent event invitation to ${selectedIds.length} friend${selectedIds.length > 1 ? 's' : ''}.`,
      [{ text: 'Done', onPress: () => router.back() }]
    );
  };

  const renderContact = ({ item }: { item: (typeof MOCK_CONTACTS)[0] }) => {
    const isSelected = selectedIds.includes(item.id);
    return (
      <TouchableOpacity
        style={styles.contactRow}
        activeOpacity={0.75}
        onPress={() => toggleSelect(item.id)}
      >
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{item.name}</Text>
          <Text style={styles.contactFollowers}>{item.followers}</Text>
        </View>
        <Ionicons
          name="checkmark-circle"
          size={24}
          color={isSelected ? Colors.primary : '#E2E2E2'}
        />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.handle} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Invite Friend</Text>
      </View>

      {/* Rounded White Search Bar (Figma 704:5643) */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="#9D9FA0"
          value={search}
          onChangeText={setSearch}
        />
        <Ionicons name="search-outline" size={22} color={Colors.primary} />
      </View>

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        renderItem={renderContact}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={48} color={Colors.border} />
            <Text style={styles.emptyText}>No friends found for "{search}"</Text>
          </View>
        }
      />

      {/* Floating Bottom INVITE CTA (Figma 704:5643) */}
      <View style={styles.bottomCtaWrapper}>
        <TouchableOpacity
          style={styles.inviteCtaBtn}
          activeOpacity={0.9}
          onPress={handleSendInvites}
        >
          <View style={{ width: 30 }} />
          <Text style={styles.inviteCtaText}>
            INVITE{selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}
          </Text>
          <View style={styles.ctaArrowCircle}>
            <Ionicons name="arrow-forward" size={16} color={Colors.white} />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  handle: {
    width: 26,
    height: 4,
    borderRadius: 2.5,
    backgroundColor: 'rgba(178, 178, 178, 0.5)',
    alignSelf: 'center',
    marginTop: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPaddingH,
    paddingTop: Spacing.md,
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Layout.screenPaddingH,
    marginBottom: Spacing.lg,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    paddingHorizontal: 20,
    height: 50,
  },
  searchInput: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  listContent: {
    paddingHorizontal: Layout.screenPaddingH,
    paddingBottom: 110,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginRight: 14,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  contactFollowers: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Colors.textSecondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textSecondary,
    marginTop: Spacing.md,
  },
  bottomCtaWrapper: {
    position: 'absolute',
    bottom: 24,
    left: 44,
    right: 44,
  },
  inviteCtaBtn: {
    height: 58,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    ...Shadow.lg,
  },
  inviteCtaText: {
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
