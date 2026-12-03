/**
 * Settings Screen — Persisted Preferences
 */
import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Spacing, Layout } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';
import { useEventStore } from '../constants/eventStore';

export default function SettingsScreen() {
  const router = useRouter();
  const settings = useEventStore((state) => state.settings);
  const updateSettings = useEventStore((state) => state.updateSettings);
  const user = useEventStore((state) => state.user);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionLabel}>PREFERENCES</Text>
        <View style={styles.row}>
          <Text style={styles.rowText}>Push Notifications</Text>
          <Switch
            value={settings.pushNotifs}
            onValueChange={(v) => updateSettings({ pushNotifs: v })}
            trackColor={{ false: '#E0E0E0', true: Colors.primary }}
            thumbColor={Colors.white}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowText}>Location Services</Text>
          <Switch
            value={settings.locationServices}
            onValueChange={(v) => updateSettings({ locationServices: v })}
            trackColor={{ false: '#E0E0E0', true: Colors.primary }}
            thumbColor={Colors.white}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowText}>Weekly Event Digest Email</Text>
          <Switch
            value={settings.emailDigest}
            onValueChange={(v) => updateSettings({ emailDigest: v })}
            trackColor={{ false: '#E0E0E0', true: Colors.primary }}
            thumbColor={Colors.white}
          />
        </View>

        <Text style={[styles.sectionLabel, { marginTop: Spacing.xl }]}>ACCOUNT</Text>
        <View style={styles.row}>
          <Text style={styles.rowText}>Signed in as</Text>
          <Text style={styles.versionText}>{user.email}</Text>
        </View>
        <TouchableOpacity
          style={styles.row}
          onPress={() => router.push('/(auth)/reset-password' as any)}
        >
          <Text style={styles.rowText}>Change Password</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textHint} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row}
          onPress={() => router.push('/(onboarding)' as any)}
        >
          <Text style={styles.rowText}>View Onboarding</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textHint} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row}
          onPress={() => Alert.alert('EventHub', 'Version 1.0.0 (Expo SDK 58 • MIT License)')}
        >
          <Text style={styles.rowText}>About EventHub</Text>
          <Text style={styles.versionText}>v1.0.0</Text>
        </TouchableOpacity>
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
  content: { paddingHorizontal: Layout.screenPaddingH, paddingTop: Spacing.sm },
  sectionLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Colors.textSecondary,
    letterSpacing: 1,
    marginBottom: Spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  rowText: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textPrimary },
  versionText: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textSecondary },
});
