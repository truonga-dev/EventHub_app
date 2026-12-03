/**
 * Messages Screen — Organizer & Friend Chats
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
import { Spacing, BorderRadius, Layout } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';

const INITIAL_CHATS = [
  {
    id: 'm1',
    name: 'Ashfak Sayem',
    lastMessage: 'See you at the International Band Music Concert!',
    time: '2m ago',
    unread: 2,
    avatar: 'https://i.pravatar.cc/150?img=11',
  },
  {
    id: 'm2',
    name: 'David Silbia',
    lastMessage: 'Are you joining Jo Malone London event?',
    time: '15m ago',
    unread: 1,
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
  {
    id: 'm3',
    name: 'Joan Baker',
    lastMessage: 'Thanks for the invite! Count me in.',
    time: '1h ago',
    unread: 0,
    avatar: 'https://i.pravatar.cc/150?img=13',
  },
];

export default function MessagesScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [chats, setChats] = useState(INITIAL_CHATS);

  const filtered = chats.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenChat = (id: string, name: string, lastMessage: string) => {
    setChats((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
    Alert.alert(name, lastMessage, [{ text: 'Close' }]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Messages</Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={20} color={Colors.primary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search conversations..."
          placeholderTextColor={Colors.textHint}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chatRow}
            activeOpacity={0.75}
            onPress={() => handleOpenChat(item.id, item.name, item.lastMessage)}
          >
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.chatBody}>
              <View style={styles.topRow}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              <View style={styles.bottomRow}>
                <Text style={styles.preview} numberOfLines={1}>
                  {item.lastMessage}
                </Text>
                {item.unread > 0 && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Layout.screenPaddingH,
    marginBottom: Spacing.md,
    paddingHorizontal: 14,
    height: 48,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.backgroundSecondary,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  list: { paddingHorizontal: Layout.screenPaddingH },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 14 },
  chatBody: { flex: 1 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  name: { fontFamily: FontFamily.semiBold, fontSize: 15, color: Colors.textPrimary },
  time: { fontFamily: FontFamily.regular, fontSize: 12, color: Colors.textSecondary },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  preview: { flex: 1, fontFamily: FontFamily.regular, fontSize: 13, color: Colors.textSecondary },
  unreadBadge: {
    backgroundColor: Colors.primary,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: { fontFamily: FontFamily.bold, fontSize: 11, color: Colors.white },
});
