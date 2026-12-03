/**
 * QR Check-In & Check-Out Screen
 * Tab 1: My QR Pass (scannable QR ticket + status + history)
 * Tab 2: Scan QR (real expo-camera QR scanner + manual code entry)
 */
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Colors } from '../constants/Colors';
import { Spacing, BorderRadius, Layout, Shadow } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';
import { useEventStore } from '../constants/eventStore';

export default function QrCheckInScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ eventId?: string; tab?: string }>();

  const events = useEventStore((state) => state.events);
  const tickets = useEventStore((state) => state.tickets);
  const user = useEventStore((state) => state.user);
  const processQrCheckInOut = useEventStore((state) => state.processQrCheckInOut);

  const [activeTab, setActiveTab] = useState<'pass' | 'scan'>(
    params.tab === 'scan' ? 'scan' : 'pass'
  );
  const [selectedEventId, setSelectedEventId] = useState<string | null>(
    params.eventId || tickets[0]?.eventId || null
  );
  const [scanMode, setScanMode] = useState<'auto' | 'check_in' | 'check_out'>('auto');
  const [torchOn, setTorchOn] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const [permission, requestPermission] = useCameraPermissions();
  const lastScanRef = useRef<number>(0);

  const activeTicket =
    tickets.find((t) => t.eventId === selectedEventId) || tickets[0] || null;
  const activeEvent = activeTicket
    ? events.find((e) => e.id === activeTicket.eventId)
    : null;

  const handleScanResult = (code: string, method: 'qr_scan' | 'manual') => {
    const res = processQrCheckInOut(code, scanMode, method);
    if (res.ok) {
      Alert.alert(
        res.action === 'check_in' ? 'Check-in thành công!' : 'Check-out thành công!',
        res.message,
        [
          {
            text: 'Xem vé QR',
            onPress: () => setActiveTab('pass'),
          },
          { text: 'Tiếp tục quét' },
        ]
      );
    } else {
      Alert.alert('Thông báo', res.message);
    }
  };

  const handleBarcodeScanned = ({ data }: { data: string }) => {
    const now = Date.now();
    if (now - lastScanRef.current < 2500) return;
    lastScanRef.current = now;
    handleScanResult(data, 'qr_scan');
  };

  const handleManualSubmit = () => {
    if (!manualCode.trim()) {
      Alert.alert('Thiếu mã', 'Vui lòng nhập mã vé hoặc mã sự kiện (VD: EVENTHUB-EVT-vn-hcm-1).');
      return;
    }
    handleScanResult(manualCode.trim(), 'manual');
    setManualCode('');
  };

  const getStatusBadge = (status: 'not_checked_in' | 'checked_in' | 'checked_out') => {
    if (status === 'checked_in') {
      return { label: 'Đã Check-in', bg: 'rgba(41, 214, 151, 0.14)', color: '#16A36D', icon: 'checkmark-circle' };
    }
    if (status === 'checked_out') {
      return { label: 'Đã Check-out', bg: 'rgba(86, 105, 255, 0.14)', color: Colors.primary, icon: 'exit-outline' };
    }
    return { label: 'Chưa Check-in', bg: 'rgba(245, 151, 98, 0.16)', color: '#D97236', icon: 'time-outline' };
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>QR Check-in / Out</Text>
      </View>

      {/* Top Segmented Tabs */}
      <View style={styles.segmentedTrack}>
        <TouchableOpacity
          style={[styles.segmentBtn, activeTab === 'pass' && styles.segmentBtnActive]}
          onPress={() => setActiveTab('pass')}
        >
          <Ionicons
            name="qr-code-outline"
            size={16}
            color={activeTab === 'pass' ? Colors.primary : Colors.textSecondary}
          />
          <Text style={[styles.segmentText, activeTab === 'pass' && styles.segmentTextActive]}>
            My QR Pass
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.segmentBtn, activeTab === 'scan' && styles.segmentBtnActive]}
          onPress={() => setActiveTab('scan')}
        >
          <Ionicons
            name="scan-outline"
            size={16}
            color={activeTab === 'scan' ? Colors.primary : Colors.textSecondary}
          />
          <Text style={[styles.segmentText, activeTab === 'scan' && styles.segmentTextActive]}>
            Scan QR
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'pass' ? (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {tickets.length === 0 ? (
            <View style={styles.emptyBox}>
              <View style={styles.emptyCircle}>
                <Ionicons name="qr-code" size={56} color={Colors.primary} />
              </View>
              <Text style={styles.emptyTitle}>Chưa có vé QR nào</Text>
              <Text style={styles.emptySub}>
                Đặt vé sự kiện bất kỳ để nhận mã QR Check-in/Check-out, hoặc chuyển sang tab Scan QR để quét mã tại cổng sự kiện.
              </Text>
              <View style={styles.emptyActions}>
                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() => router.push('/(main)/(home)/see-all' as any)}
                >
                  <Text style={styles.primaryBtnText}>KHÁM PHÁ SỰ KIỆN</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.secondaryBtn}
                  onPress={() => setActiveTab('scan')}
                >
                  <Text style={styles.secondaryBtnText}>QUÉT MÃ QR NGAY</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <>
              {/* Ticket Selector Pills if user booked multiple events */}
              {tickets.length > 1 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.ticketSelectorRow}
                >
                  {tickets.map((t) => {
                    const ev = events.find((e) => e.id === t.eventId);
                    const isSelected = activeTicket?.eventId === t.eventId;
                    return (
                      <TouchableOpacity
                        key={t.eventId}
                        style={[styles.ticketChip, isSelected && styles.ticketChipActive]}
                        onPress={() => setSelectedEventId(t.eventId)}
                      >
                        <Text
                          style={[styles.ticketChipText, isSelected && styles.ticketChipTextActive]}
                          numberOfLines={1}
                        >
                          {ev?.title || t.eventId}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              )}

              {activeTicket && activeEvent && (() => {
                const badge = getStatusBadge(activeTicket.checkInStatus);
                const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data=${encodeURIComponent(
                  activeTicket.ticketCode
                )}`;

                return (
                  <View style={styles.passCard}>
                    {/* Event Summary */}
                    <View style={styles.passHeader}>
                      <Image source={{ uri: activeEvent.image }} style={styles.passThumb} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.passTitle} numberOfLines={2}>
                          {activeEvent.title}
                        </Text>
                        <Text style={styles.passMeta}>
                          {activeEvent.date} • {activeEvent.time}
                        </Text>
                        <Text style={styles.passLoc} numberOfLines={1}>
                          {activeEvent.locationName}
                        </Text>
                      </View>
                    </View>

                    {/* Status Badge */}
                    <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
                      <Ionicons name={badge.icon as any} size={16} color={badge.color} />
                      <Text style={[styles.statusBadgeText, { color: badge.color }]}>
                        {badge.label}
                        {activeTicket.checkInStatus === 'checked_in' && activeTicket.checkedInAt
                          ? ` • ${activeTicket.checkedInAt}`
                          : activeTicket.checkInStatus === 'checked_out' && activeTicket.checkedOutAt
                            ? ` • ${activeTicket.checkedOutAt}`
                            : ''}
                      </Text>
                    </View>

                    {/* Scannable QR Code */}
                    <View style={styles.qrWrapper}>
                      <Image source={{ uri: qrImageUrl }} style={styles.qrImage} />
                      <Text style={styles.ticketCodeText}>{activeTicket.ticketCode}</Text>
                      <Text style={styles.holderText}>
                        {user.name} • {activeTicket.quantity} vé
                      </Text>
                    </View>

                    {/* Quick Check-in / Check-out Buttons */}
                    <View style={styles.quickActionRow}>
                      <TouchableOpacity
                        style={[
                          styles.checkInBtn,
                          activeTicket.checkInStatus === 'checked_in' && styles.btnDisabled,
                        ]}
                        disabled={activeTicket.checkInStatus === 'checked_in'}
                        onPress={() => {
                          const res = processQrCheckInOut(
                            activeTicket.ticketCode,
                            'check_in',
                            'manual'
                          );
                          Alert.alert(res.ok ? 'Check-in thành công!' : 'Thông báo', res.message);
                        }}
                      >
                        <Ionicons name="log-in-outline" size={18} color={Colors.white} />
                        <Text style={styles.actionBtnText}>CHECK-IN</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          styles.checkOutBtn,
                          activeTicket.checkInStatus !== 'checked_in' && styles.btnDisabled,
                        ]}
                        disabled={activeTicket.checkInStatus !== 'checked_in'}
                        onPress={() => {
                          const res = processQrCheckInOut(
                            activeTicket.ticketCode,
                            'check_out',
                            'manual'
                          );
                          Alert.alert(res.ok ? 'Check-out thành công!' : 'Thông báo', res.message);
                        }}
                      >
                        <Ionicons name="log-out-outline" size={18} color={Colors.white} />
                        <Text style={styles.actionBtnText}>CHECK-OUT</Text>
                      </TouchableOpacity>
                    </View>

                    {/* History Timeline */}
                    <View style={styles.historySection}>
                      <Text style={styles.historyTitle}>Lịch sử Check-in / Check-out</Text>
                      {activeTicket.history.length === 0 ? (
                        <Text style={styles.historyEmpty}>Chưa có lượt quét nào.</Text>
                      ) : (
                        activeTicket.history.map((log, idx) => (
                          <View key={idx} style={styles.historyRow}>
                            <Ionicons
                              name={log.action === 'check_in' ? 'enter-outline' : 'exit-outline'}
                              size={16}
                              color={log.action === 'check_in' ? Colors.green : Colors.primary}
                            />
                            <Text style={styles.historyText}>
                              {log.action === 'check_in' ? 'Check-in' : 'Check-out'} (
                              {log.method === 'qr_scan' ? 'Quét QR' : 'Thủ công'})
                            </Text>
                            <Text style={styles.historyTime}>{log.time}</Text>
                          </View>
                        ))
                      )}
                    </View>
                  </View>
                );
              })()}
            </>
          )}
        </ScrollView>
      ) : (
        /* ─── Tab 2: Camera QR Scanner ────────────────────────────── */
        <View style={styles.scannerContainer}>
          {/* Mode Selector */}
          <View style={styles.modeRow}>
            {(
              [
                { id: 'auto', label: 'Tự động' },
                { id: 'check_in', label: 'Check-In' },
                { id: 'check_out', label: 'Check-Out' },
              ] as const
            ).map((m) => (
              <TouchableOpacity
                key={m.id}
                style={[styles.modeChip, scanMode === m.id && styles.modeChipActive]}
                onPress={() => setScanMode(m.id)}
              >
                <Text style={[styles.modeChipText, scanMode === m.id && styles.modeChipTextActive]}>
                  {m.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Camera Preview */}
          <View style={styles.cameraBox}>
            {!permission ? (
              <View style={styles.permissionBox}>
                <Text style={styles.permissionText}>Đang kiểm tra quyền Camera...</Text>
              </View>
            ) : !permission.granted ? (
              <View style={styles.permissionBox}>
                <Ionicons name="camera-outline" size={48} color={Colors.primary} />
                <Text style={styles.permissionTitle}>Cần quyền truy cập Camera</Text>
                <Text style={styles.permissionText}>
                  Cấp quyền Camera để quét mã QR Check-in / Check-out trực tiếp tại sự kiện.
                </Text>
                <TouchableOpacity style={styles.primaryBtn} onPress={requestPermission}>
                  <Text style={styles.primaryBtnText}>CẤP QUYỀN CAMERA</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <CameraView
                style={styles.camera}
                facing="back"
                enableTorch={torchOn}
                barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
                onBarcodeScanned={handleBarcodeScanned}
              >
                <View style={styles.scanOverlay}>
                  <View style={styles.scanFrame} />
                  <Text style={styles.scanHint}>Đưa mã QR vé EventHub vào khung</Text>
                  <TouchableOpacity
                    style={styles.torchBtn}
                    onPress={() => setTorchOn((prev) => !prev)}
                  >
                    <Ionicons
                      name={torchOn ? 'flash' : 'flash-outline'}
                      size={20}
                      color={Colors.white}
                    />
                    <Text style={styles.torchText}>{torchOn ? 'Tắt đèn' : 'Bật đèn'}</Text>
                  </TouchableOpacity>
                </View>
              </CameraView>
            )}
          </View>

          {/* Manual Code Input Fallback */}
          <View style={styles.manualSection}>
            <Text style={styles.manualLabel}>Hoặc nhập mã QR thủ công</Text>
            <View style={styles.manualRow}>
              <TextInput
                style={styles.manualInput}
                placeholder="VD: EVENTHUB-EVT-vn-hcm-1"
                placeholderTextColor={Colors.textHint}
                value={manualCode}
                onChangeText={setManualCode}
                autoCapitalize="characters"
              />
              <TouchableOpacity style={styles.manualBtn} onPress={handleManualSubmit}>
                <Ionicons name="checkmark" size={20} color={Colors.white} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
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
  headerTitle: { fontFamily: FontFamily.medium, fontSize: 22, color: Colors.textPrimary },
  segmentedTrack: {
    flexDirection: 'row',
    marginHorizontal: Layout.screenPaddingH,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: BorderRadius.full,
    padding: 4,
    marginBottom: Spacing.md,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 40,
    borderRadius: BorderRadius.full,
  },
  segmentBtnActive: {
    backgroundColor: Colors.white,
    ...Shadow.sm,
  },
  segmentText: { fontFamily: FontFamily.medium, fontSize: 14, color: Colors.textSecondary },
  segmentTextActive: { color: Colors.primary },
  scrollContent: { paddingHorizontal: Layout.screenPaddingH, paddingBottom: 40 },
  ticketSelectorRow: { gap: 8, paddingBottom: Spacing.md },
  ticketChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.backgroundSecondary,
    maxWidth: 200,
  },
  ticketChipActive: { backgroundColor: Colors.primary },
  ticketChipText: { fontFamily: FontFamily.medium, fontSize: 13, color: Colors.textPrimary },
  ticketChipTextActive: { color: Colors.white },
  passCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius['2xl'],
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadow.md,
  },
  passHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: Spacing.md },
  passThumb: { width: 64, height: 64, borderRadius: 12 },
  passTitle: { fontFamily: FontFamily.semiBold, fontSize: 16, color: Colors.textPrimary },
  passMeta: { fontFamily: FontFamily.medium, fontSize: 12, color: Colors.primary, marginTop: 2 },
  passLoc: { fontFamily: FontFamily.regular, fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
  },
  statusBadgeText: { fontFamily: FontFamily.semiBold, fontSize: 13 },
  qrWrapper: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    backgroundColor: '#FAFAFD',
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
  },
  qrImage: { width: 200, height: 200, borderRadius: 12, backgroundColor: Colors.white },
  ticketCodeText: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Colors.textPrimary,
    marginTop: Spacing.md,
    letterSpacing: 1,
  },
  holderText: { fontFamily: FontFamily.regular, fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  quickActionRow: { flexDirection: 'row', gap: 12, marginBottom: Spacing.lg },
  checkInBtn: {
    flex: 1,
    height: 48,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.green,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  checkOutBtn: {
    flex: 1,
    height: 48,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  btnDisabled: { opacity: 0.4 },
  actionBtnText: { fontFamily: FontFamily.semiBold, fontSize: 14, color: Colors.white },
  historySection: {
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingTop: Spacing.md,
  },
  historyTitle: { fontFamily: FontFamily.semiBold, fontSize: 14, color: Colors.textPrimary, marginBottom: 8 },
  historyEmpty: { fontFamily: FontFamily.regular, fontSize: 13, color: Colors.textSecondary },
  historyRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6 },
  historyText: { flex: 1, fontFamily: FontFamily.regular, fontSize: 13, color: Colors.textPrimary },
  historyTime: { fontFamily: FontFamily.medium, fontSize: 12, color: Colors.textSecondary },
  emptyBox: { alignItems: 'center', paddingTop: 48, paddingHorizontal: 16 },
  emptyCircle: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: 'rgba(86, 105, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  emptyTitle: { fontFamily: FontFamily.semiBold, fontSize: 20, color: Colors.textPrimary, marginBottom: 8 },
  emptySub: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  emptyActions: { width: '100%', gap: 12 },
  primaryBtn: {
    backgroundColor: Colors.primary,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    ...Shadow.md,
  },
  primaryBtnText: { fontFamily: FontFamily.medium, fontSize: 14, color: Colors.white, letterSpacing: 0.8 },
  secondaryBtn: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: { fontFamily: FontFamily.medium, fontSize: 14, color: Colors.primary, letterSpacing: 0.8 },
  scannerContainer: { flex: 1, paddingHorizontal: Layout.screenPaddingH, paddingBottom: 20 },
  modeRow: { flexDirection: 'row', gap: 8, marginBottom: Spacing.md },
  modeChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
  },
  modeChipActive: { backgroundColor: Colors.primary },
  modeChipText: { fontFamily: FontFamily.medium, fontSize: 13, color: Colors.textSecondary },
  modeChipTextActive: { color: Colors.white },
  cameraBox: {
    flex: 1,
    borderRadius: BorderRadius['2xl'],
    overflow: 'hidden',
    backgroundColor: '#120D26',
    marginBottom: Spacing.md,
  },
  camera: { flex: 1 },
  scanOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.28)',
  },
  scanFrame: {
    width: 220,
    height: 220,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#00F8FF',
    backgroundColor: 'transparent',
  },
  scanHint: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.white,
    marginTop: 18,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
  },
  torchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
  },
  torchText: { fontFamily: FontFamily.medium, fontSize: 12, color: Colors.white },
  permissionBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 12,
    backgroundColor: '#F6F7FF',
  },
  permissionTitle: { fontFamily: FontFamily.semiBold, fontSize: 17, color: Colors.textPrimary },
  permissionText: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  manualSection: { paddingTop: 4 },
  manualLabel: { fontFamily: FontFamily.medium, fontSize: 13, color: Colors.textSecondary, marginBottom: 8 },
  manualRow: { flexDirection: 'row', gap: 10 },
  manualInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: 14,
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  manualBtn: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
