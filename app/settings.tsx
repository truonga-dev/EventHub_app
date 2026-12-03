/**
 * Settings Screen
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Spacing, Layout } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';

export default function SettingsScreen() {
  const router = useRouter();
  const [pushNotifs, setPushNotifs] = useState(true);
  const [locationServices, setLocationServices] = useState(true);
  const [emailDigest, setEmailDigest] = useState(false);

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
            value={pushNotifs}
            onValueChange={setPushNotifs}
            trackColor={{ false: '#E0E0E0', true: Colors.primary }}
            thumbColor={Colors.white}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowText}>Location Services</Text>
          <Switch
            value={locationServices}
            onValueChange={setLocationServices}
            trackColor={{ false: '#E0E0E0', true: Colors.primary }}
            thumbColor={Colors.white}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowText}>Weekly Event Digest Email</Text>
          <Switch
            value={emailDigest}
            onValueChange={setEmailDigest}
            trackColor={{ false: '#E0E0E0', true: Colors.primary }}
            thumbColor={Colors.white}
          />
        </View>

        <Text style={[styles.sectionLabel, { marginTop: Spacing.xl }]}>ACCOUNT</Text>
        <TouchableOpacity
          style={styles.row}
          onPress={() => router.push('/(auth)/reset-password' as any)}
        >
          <Text style={styles.rowText}>Change Password</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textHint} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row}
          onPress={() => Alert.alert('EventHub', 'Version 1.0.0 (Expo SDK 58)')}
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
