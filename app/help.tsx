/**
 * Help & FAQs Screen
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Spacing, BorderRadius, Layout } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';

const FAQS = [
  {
    q: 'How do I book tickets for an event?',
    a: 'Open any event from Explore, Search, or Map, then tap "BUY TICKET" at the bottom of the Event Details screen to choose your ticket quantity and confirm.',
  },
  {
    q: 'Where can I view my booked tickets?',
    a: 'All your confirmed tickets appear under the Events tab (Upcoming) and inside your Profile screen under "My Booked Tickets".',
  },
  {
    q: 'How do I invite friends to an event?',
    a: 'Tap the "Invite" button on the Event Details card or the "Invite your friends" banner on the Home screen to select friends and send invitations.',
  },
  {
    q: 'Can I create and publish my own event?',
    a: 'Yes! Tap the blue "+" button in the center of the bottom navigation bar to fill out event details and publish it immediately.',
  },
];

export default function HelpScreen() {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Helps & FAQs</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <TouchableOpacity
              key={idx}
              style={styles.faqCard}
              activeOpacity={0.85}
              onPress={() => setOpenIndex(isOpen ? null : idx)}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.question}>{item.q}</Text>
                <Ionicons
                  name={isOpen ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color={Colors.primary}
                />
              </View>
              {isOpen && <Text style={styles.answer}>{item.a}</Text>}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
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
  content: { paddingHorizontal: Layout.screenPaddingH, paddingTop: Spacing.sm, gap: Spacing.md },
  faqCard: {
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    backgroundColor: '#FAFAFD',
  },
  faqHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  question: { flex: 1, fontFamily: FontFamily.semiBold, fontSize: 15, color: Colors.textPrimary },
  answer: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 21,
    marginTop: Spacing.sm,
  },
});
