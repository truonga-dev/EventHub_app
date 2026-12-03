/**
 * Messages Screen — Real Interactive Organizer & Friend Chat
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
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Spacing, BorderRadius, Layout } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';
import { useEventStore } from '../constants/eventStore';

export default function MessagesScreen() {
  const router = useRouter();
  const conversations = useEventStore((state) => state.conversations);
  const sendMessage = useEventStore((state) => state.sendMessage);
  const markConversationRead = useEventStore((state) => state.markConversationRead);

  const [search, setSearch] = useState('');
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const filtered = conversations.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const activeChat = conversations.find((c) => c.id === activeChatId) || null;

  const handleOpenChat = (id: string) => {
    markConversationRead(id);
    setActiveChatId(id);
  };

  const handleSend = () => {
    if (!activeChatId || !draft.trim()) return;
    sendMessage(activeChatId, draft);
    setDraft('');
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
        renderItem={({ item }) => {
          const lastMsg = item.messages[item.messages.length - 1];
          return (
            <TouchableOpacity
              style={styles.chatRow}
              activeOpacity={0.75}
              onPress={() => handleOpenChat(item.id)}
            >
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={styles.chatBody}>
                <View style={styles.topRow}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.time}>{lastMsg?.time || ''}</Text>
                </View>
                <View style={styles.bottomRow}>
                  <Text style={styles.preview} numberOfLines={1}>
                    {lastMsg?.sender === 'me' ? `You: ${lastMsg.text}` : lastMsg?.text || ''}
                  </Text>
                  {item.unread > 0 && (
                    <View style={styles.unreadBadge}>
                      <Text style={styles.unreadText}>{item.unread}</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* Interactive Chat Room Modal */}
      <Modal
        visible={!!activeChat}
        animationType="slide"
        onRequestClose={() => setActiveChatId(null)}
      >
        <SafeAreaView style={styles.safeArea}>
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
            <View style={styles.chatHeader}>
              <TouchableOpacity onPress={() => setActiveChatId(null)} style={styles.iconBtn}>
                <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
              </TouchableOpacity>
              {activeChat && <Image source={{ uri: activeChat.avatar }} style={styles.chatAvatar} />}
              <Text style={styles.chatTitle}>{activeChat?.name}</Text>
            </View>

            <FlatList
              data={activeChat?.messages || []}
              keyExtractor={(m) => m.id}
              contentContainerStyle={styles.messagesList}
              renderItem={({ item }) => {
                const isMe = item.sender === 'me';
                return (
                  <View style={[styles.bubbleRow, isMe && styles.bubbleRowMe]}>
                    <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
                      <Text style={[styles.bubbleText, isMe && styles.bubbleTextMe]}>
                        {item.text}
                      </Text>
                      <Text style={[styles.bubbleTime, isMe && styles.bubbleTimeMe]}>
                        {item.time}
                      </Text>
                    </View>
                  </View>
                );
              }}
            />

            <View style={styles.composerRow}>
              <TextInput
                style={styles.composerInput}
                placeholder="Type a message..."
                placeholderTextColor={Colors.textHint}
                value={draft}
                onChangeText={setDraft}
                onSubmitEditing={handleSend}
              />
              <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                <Ionicons name="send" size={18} color={Colors.white} />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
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
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPaddingH,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    gap: 12,
  },
  chatAvatar: { width: 38, height: 38, borderRadius: 19 },
  chatTitle: { fontFamily: FontFamily.semiBold, fontSize: 17, color: Colors.textPrimary },
  messagesList: { padding: Layout.screenPaddingH, gap: 12 },
  bubbleRow: { flexDirection: 'row', justifyContent: 'flex-start' },
  bubbleRowMe: { justifyContent: 'flex-end' },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },
  bubbleOther: {
    backgroundColor: Colors.backgroundSecondary,
    borderBottomLeftRadius: 4,
  },
  bubbleMe: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  bubbleText: { fontFamily: FontFamily.regular, fontSize: 14, color: Colors.textPrimary, lineHeight: 20 },
  bubbleTextMe: { color: Colors.white },
  bubbleTime: { fontFamily: FontFamily.regular, fontSize: 10, color: Colors.textSecondary, marginTop: 4, alignSelf: 'flex-end' },
  bubbleTimeMe: { color: 'rgba(255,255,255,0.75)' },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPaddingH,
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    gap: 10,
  },
  composerInput: {
    flex: 1,
    height: 46,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.backgroundSecondary,
    paddingHorizontal: 16,
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
