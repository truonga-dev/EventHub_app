/**
 * Reusable Location Picker Modal — Real GPS (expo-location) + Search & Custom City
 */
import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  ActivityIndicator,
  Alert,
  TouchableWithoutFeedback,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { Colors } from '../../constants/Colors';
import { Spacing, BorderRadius, Shadow } from '../../constants/Spacing';
import { FontFamily, FontSize } from '../../constants/Typography';

export interface SelectedLocationPayload {
  label: string;
  latitude?: number;
  longitude?: number;
}

interface LocationPickerModalProps {
  visible: boolean;
  currentLocation: string;
  onClose: () => void;
  onSelect: (payload: SelectedLocationPayload) => void;
}

const POPULAR_LOCATIONS: SelectedLocationPayload[] = [
  { label: 'Ho Chi Minh City, Vietnam', latitude: 10.8231, longitude: 106.6297 },
  { label: 'Ha Noi, Vietnam', latitude: 21.0278, longitude: 105.8342 },
  { label: 'Da Nang, Vietnam', latitude: 16.0544, longitude: 108.2022 },
  { label: 'New York, USA', latitude: 40.7128, longitude: -74.006 },
  { label: 'London, UK', latitude: 51.5072, longitude: -0.1276 },
  { label: 'San Francisco, CA', latitude: 37.7749, longitude: -122.4194 },
  { label: 'Santa Cruz, CA', latitude: 36.9741, longitude: -122.0308 },
  { label: 'Singapore', latitude: 1.3521, longitude: 103.8198 },
  { label: 'Tokyo, Japan', latitude: 35.6762, longitude: 139.6503 },
];

export default function LocationPickerModal({
  visible,
  currentLocation,
  onClose,
  onSelect,
}: LocationPickerModalProps) {
  const [query, setQuery] = useState('');
  const [locating, setLocating] = useState(false);

  const filtered = POPULAR_LOCATIONS.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleUseCurrentGps = async () => {
    try {
      setLocating(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Chưa cấp quyền vị trí',
          'Vui lòng cho phép ứng dụng truy cập vị trí trong cài đặt thiết bị, hoặc chọn địa điểm từ danh sách bên dưới.'
        );
        return;
      }

      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const { latitude, longitude } = pos.coords;

      let label = `${latitude.toFixed(3)}, ${longitude.toFixed(3)}`;
      try {
        const places = await Location.reverseGeocodeAsync({ latitude, longitude });
        if (places && places.length > 0) {
          const p = places[0];
          const city = p.city || p.subregion || p.region || p.district;
          const country = p.country;
          if (city && country) {
            label = `${city}, ${country}`;
          } else if (city) {
            label = city;
          } else if (country) {
            label = country;
          }
        }
      } catch {
        // Fallback to coordinate label if reverse geocode fails offline
      }

      onSelect({ label, latitude, longitude });
      setQuery('');
      onClose();
    } catch {
      Alert.alert(
        'Không lấy được GPS',
        'Không thể xác định vị trí hiện tại. Bạn có thể chọn hoặc nhập tên thành phố bên dưới.'
      );
    } finally {
      setLocating(false);
    }
  };

  const handleUseCustomInput = () => {
    const trimmed = query.trim();
    if (!trimmed) return;
    onSelect({ label: trimmed });
    setQuery('');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.sheet}>
              <View style={styles.handle} />
              <View style={styles.header}>
                <Text style={styles.title}>Select Location</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <Ionicons name="close" size={22} color={Colors.textPrimary} />
                </TouchableOpacity>
              </View>

              {/* Search / Custom City Input */}
              <View style={styles.searchBox}>
                <Ionicons name="search-outline" size={20} color={Colors.primary} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Tìm hoặc nhập thành phố..."
                  placeholderTextColor={Colors.textHint}
                  value={query}
                  onChangeText={setQuery}
                  returnKeyType="done"
                  onSubmitEditing={handleUseCustomInput}
                />
                {query.length > 0 && (
                  <TouchableOpacity onPress={() => setQuery('')}>
                    <Ionicons name="close-circle" size={18} color={Colors.textHint} />
                  </TouchableOpacity>
                )}
              </View>

              {/* GPS Button */}
              <TouchableOpacity
                style={styles.gpsBtn}
                activeOpacity={0.85}
                onPress={handleUseCurrentGps}
                disabled={locating}
              >
                <View style={styles.gpsIconBox}>
                  {locating ? (
                    <ActivityIndicator size="small" color={Colors.primary} />
                  ) : (
                    <Ionicons name="locate" size={20} color={Colors.primary} />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.gpsTitle}>Use Current Location (GPS)</Text>
                  <Text style={styles.gpsSubtitle}>
                    {locating ? 'Đang xác định vị trí...' : 'Tự động lấy vị trí hiện tại của bạn'}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.primary} />
              </TouchableOpacity>

              {/* Custom Input Shortcut */}
              {query.trim().length > 0 &&
                !filtered.some(
                  (item) => item.label.toLowerCase() === query.trim().toLowerCase()
                ) && (
                  <TouchableOpacity
                    style={styles.customBtn}
                    onPress={handleUseCustomInput}
                  >
                    <Ionicons name="add-circle-outline" size={20} color={Colors.primary} />
                    <Text style={styles.customBtnText}>
                      Chọn địa điểm "{query.trim()}"
                    </Text>
                  </TouchableOpacity>
                )}

              <Text style={styles.sectionLabel}>POPULAR LOCATIONS</Text>
              <FlatList
                data={filtered}
                keyExtractor={(item) => item.label}
                style={styles.list}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => {
                  const isActive = item.label.toLowerCase() === currentLocation.toLowerCase();
                  return (
                    <TouchableOpacity
                      style={[styles.optionRow, isActive && styles.optionRowActive]}
                      onPress={() => {
                        onSelect(item);
                        setQuery('');
                        onClose();
                      }}
                    >
                      <Ionicons
                        name="location"
                        size={18}
                        color={isActive ? Colors.primary : Colors.textSecondary}
                      />
                      <Text
                        style={[styles.optionText, isActive && styles.optionTextActive]}
                      >
                        {item.label}
                      </Text>
                      {isActive && (
                        <Ionicons name="checkmark-circle" size={20} color={Colors.primary} />
                      )}
                    </TouchableOpacity>
                  );
                }}
              />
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
    backgroundColor: 'rgba(18, 13, 38, 0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: Spacing.xl,
    paddingTop: 10,
    paddingBottom: 30,
    maxHeight: '82%',
    ...Shadow.lg,
  },
  handle: {
    width: 32,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(178, 178, 178, 0.5)',
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  title: {
    fontFamily: FontFamily.semiBold,
    fontSize: 20,
    color: Colors.textPrimary,
  },
  closeBtn: {
    padding: 4,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: 14,
    height: 48,
    gap: 10,
    marginBottom: Spacing.md,
  },
  searchInput: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  gpsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(86, 105, 255, 0.08)',
    borderRadius: BorderRadius.xl,
    padding: 12,
    marginBottom: Spacing.md,
    gap: 12,
  },
  gpsIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gpsTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Colors.primary,
  },
  gpsSubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  customBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: BorderRadius.md,
    backgroundColor: '#F5F7FF',
    marginBottom: Spacing.md,
  },
  customBtnText: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Colors.primary,
  },
  sectionLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
    color: Colors.textSecondary,
    letterSpacing: 1,
    marginBottom: Spacing.xs,
  },
  list: {
    maxHeight: 280,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 10,
    borderRadius: BorderRadius.md,
    gap: 10,
  },
  optionRowActive: {
    backgroundColor: 'rgba(86, 105, 255, 0.08)',
  },
  optionText: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  optionTextActive: {
    fontFamily: FontFamily.semiBold,
    color: Colors.primary,
  },
});
