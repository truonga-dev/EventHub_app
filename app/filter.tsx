/**
 * Filter Screen — Bottom Sheet Style
 * Figma: Filter (node 704:8095)
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Spacing, BorderRadius, Layout, Shadow } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';
import { CATEGORIES } from '../constants/MockData';
import { useEventStore, DEFAULT_FILTERS } from '../constants/eventStore';

const TIME_OPTIONS = [
  { id: 'today', label: 'Today' },
  { id: 'tomorrow', label: 'Tomorrow' },
  { id: 'this_week', label: 'This week' },
] as const;

const LOCATIONS = ['New York, USA', 'London, UK', 'San Francisco, CA', 'Santa Cruz, CA'];
const CALENDAR_DATES = ['14 Dec 2026', '20 Dec 2026', '28 Dec 2026', '05 Jan 2027'];
const HISTOGRAM_BARS = [19, 51, 38, 29, 25, 29, 38, 29, 25, 29, 38];

export default function FilterScreen() {
  const router = useRouter();
  const storedFilters = useEventStore((state) => state.filters);
  const setFilters = useEventStore((state) => state.setFilters);
  const resetFilters = useEventStore((state) => state.resetFilters);

  const [selectedCategories, setSelectedCategories] = useState<string[]>(storedFilters.categories);
  const [selectedTime, setSelectedTime] = useState<'today' | 'tomorrow' | 'this_week' | null>(
    storedFilters.time
  );
  const [customDate, setCustomDate] = useState<string | null>(storedFilters.customDate);
  const [location, setLocation] = useState<string>(storedFilters.location);
  const [minPrice, setMinPrice] = useState<number>(storedFilters.minPrice);
  const [maxPrice, setMaxPrice] = useState<number>(storedFilters.maxPrice);

  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setSelectedCategories(DEFAULT_FILTERS.categories);
    setSelectedTime(DEFAULT_FILTERS.time);
    setCustomDate(DEFAULT_FILTERS.customDate);
    setLocation(DEFAULT_FILTERS.location);
    setMinPrice(DEFAULT_FILTERS.minPrice);
    setMaxPrice(DEFAULT_FILTERS.maxPrice);
    resetFilters();
  };

  const handleApply = () => {
    setFilters({
      categories: selectedCategories,
      time: selectedTime,
      customDate,
      location,
      minPrice,
      maxPrice,
    });
    router.back();
  };

  const adjustMin = (delta: number) => {
    setMinPrice((prev) => Math.max(0, Math.min(maxPrice - 10, prev + delta)));
  };

  const adjustMax = (delta: number) => {
    setMaxPrice((prev) => Math.min(200, Math.max(minPrice + 10, prev + delta)));
  };

  const leftPct = (minPrice / 200) * 100;
  const rightPct = 100 - (maxPrice / 200) * 100;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.container}>
        {/* Top Sheet Handle & Header */}
        <View style={styles.handle} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Filter</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
            <Ionicons name="close" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Circular Categories (Figma 704:8095) */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryCircleRow}
          >
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategories.includes(cat.id);
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={styles.categoryCircleItem}
                  activeOpacity={0.85}
                  onPress={() => toggleCategory(cat.id)}
                >
                  <View
                    style={[
                      styles.categoryCircle,
                      isActive ? styles.categoryCircleActive : styles.categoryCircleInactive,
                    ]}
                  >
                    <Ionicons
                      name={cat.icon as any}
                      size={26}
                      color={isActive ? Colors.white : '#B6B6B6'}
                    />
                  </View>
                  <Text style={[styles.categoryCircleLabel, isActive && styles.categoryCircleLabelActive]}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Time & Date */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Time & Date</Text>
            <View style={styles.timeRow}>
              {TIME_OPTIONS.map((time) => {
                const isActive = selectedTime === time.id;
                return (
                  <TouchableOpacity
                    key={time.id}
                    style={[styles.timeBtn, isActive && styles.timeBtnActive]}
                    onPress={() => {
                      setSelectedTime(isActive ? null : time.id);
                      setCustomDate(null);
                    }}
                  >
                    <Text style={[styles.timeBtnText, isActive && styles.timeBtnTextActive]}>
                      {time.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              style={[styles.calendarBtn, customDate && styles.calendarBtnActive]}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar" size={20} color={Colors.primary} />
              <Text style={styles.calendarBtnText}>
                {customDate ? customDate : 'Choose from calendar'}
              </Text>
              <Ionicons name="chevron-forward" size={18} color={Colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Location */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location</Text>
            <TouchableOpacity
              style={styles.locationSelector}
              activeOpacity={0.8}
              onPress={() => setShowLocationPicker(true)}
            >
              <View style={styles.locationIconOuter}>
                <View style={styles.locationIconInner}>
                  <Ionicons name="location-outline" size={18} color={Colors.primary} />
                </View>
              </View>
              <Text style={styles.locationText}>{location}</Text>
              <Ionicons name="chevron-forward" size={18} color={Colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Select Price Range with Histogram (Figma 704:8118) */}
          <View style={styles.section}>
            <View style={styles.priceHeader}>
              <Text style={styles.sectionTitle}>Select price range</Text>
              <Text style={styles.priceValue}>
                ${minPrice}-${maxPrice}
              </Text>
            </View>

            {/* Histogram Bars */}
            <View style={styles.histogramRow}>
              {HISTOGRAM_BARS.map((h, idx) => {
                const barPct = (idx / (HISTOGRAM_BARS.length - 1)) * 100;
                const inRange = barPct >= leftPct && barPct <= 100 - rightPct;
                return (
                  <View
                    key={idx}
                    style={[
                      styles.histogramBar,
                      { height: h },
                      inRange && styles.histogramBarActive,
                    ]}
                  />
                );
              })}
            </View>

            {/* Slider Track */}
            <View style={styles.sliderTrack}>
              <View
                style={[
                  styles.sliderFill,
                  { left: `${leftPct}%`, right: `${rightPct}%` },
                ]}
              />
              <View style={[styles.sliderHandle, { left: `${Math.max(0, leftPct - 5)}%` }]}>
                <Ionicons name="code" size={16} color={Colors.primary} />
              </View>
              <View style={[styles.sliderHandle, { right: `${Math.max(0, rightPct - 5)}%` }]}>
                <Ionicons name="code" size={16} color={Colors.primary} />
              </View>
            </View>

            {/* Interactive Fine-Tune Price Controls */}
            <View style={styles.priceControlsRow}>
              <View style={styles.priceControlGroup}>
                <Text style={styles.priceControlLabel}>Min</Text>
                <TouchableOpacity style={styles.stepBtn} onPress={() => adjustMin(-10)}>
                  <Ionicons name="remove" size={16} color={Colors.primary} />
                </TouchableOpacity>
                <Text style={styles.stepVal}>${minPrice}</Text>
                <TouchableOpacity style={styles.stepBtn} onPress={() => adjustMin(10)}>
                  <Ionicons name="add" size={16} color={Colors.primary} />
                </TouchableOpacity>
              </View>

              <View style={styles.priceControlGroup}>
                <Text style={styles.priceControlLabel}>Max</Text>
                <TouchableOpacity style={styles.stepBtn} onPress={() => adjustMax(-10)}>
                  <Ionicons name="remove" size={16} color={Colors.primary} />
                </TouchableOpacity>
                <Text style={styles.stepVal}>${maxPrice}</Text>
                <TouchableOpacity style={styles.stepBtn} onPress={() => adjustMax(10)}>
                  <Ionicons name="add" size={16} color={Colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Bottom RESET & APPLY Buttons (Figma 704:8151) */}
        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.resetBtn} onPress={handleReset} activeOpacity={0.8}>
            <Text style={styles.resetBtnText}>RESET</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.applyBtn} onPress={handleApply} activeOpacity={0.85}>
            <Text style={styles.applyBtnText}>APPLY</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Location Picker Modal */}
      <Modal
        visible={showLocationPicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLocationPicker(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowLocationPicker(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.pickerModal}>
              <Text style={styles.pickerTitle}>Choose Location</Text>
              {LOCATIONS.map((loc) => (
                <TouchableOpacity
                  key={loc}
                  style={styles.pickerOption}
                  onPress={() => {
                    setLocation(loc);
                    setShowLocationPicker(false);
                  }}
                >
                  <Text
                    style={[
                      styles.pickerOptionText,
                      loc === location && styles.pickerOptionTextActive,
                    ]}
                  >
                    {loc}
                  </Text>
                  {loc === location && (
                    <Ionicons name="checkmark" size={18} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Calendar Date Picker Modal */}
      <Modal
        visible={showDatePicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDatePicker(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowDatePicker(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.pickerModal}>
              <Text style={styles.pickerTitle}>Choose Date</Text>
              {CALENDAR_DATES.map((dateStr) => (
                <TouchableOpacity
                  key={dateStr}
                  style={styles.pickerOption}
                  onPress={() => {
                    setCustomDate(dateStr);
                    setSelectedTime(null);
                    setShowDatePicker(false);
                  }}
                >
                  <Text
                    style={[
                      styles.pickerOptionText,
                      dateStr === customDate && styles.pickerOptionTextActive,
                    ]}
                  >
                    {dateStr}
                  </Text>
                  {dateStr === customDate && (
                    <Ionicons name="checkmark" size={18} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
  },
  handle: {
    width: 26,
    height: 4,
    borderRadius: 2.5,
    backgroundColor: 'rgba(178, 178, 178, 0.5)',
    alignSelf: 'center',
    marginTop: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPaddingH,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 25,
    color: Colors.textPrimary,
  },
  closeBtn: {
    padding: 4,
  },
  scrollContent: {
    paddingHorizontal: Layout.screenPaddingH,
  },
  categoryCircleRow: {
    paddingVertical: Spacing.sm,
    gap: 18,
    marginBottom: Spacing.xl,
  },
  categoryCircleItem: {
    alignItems: 'center',
    width: 68,
  },
  categoryCircle: {
    width: 63,
    height: 63,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  categoryCircleActive: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  categoryCircleInactive: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  categoryCircleLabel: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  categoryCircleLabelActive: {
    fontFamily: FontFamily.medium,
    color: Colors.primary,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  timeRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: Spacing.md,
  },
  timeBtn: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    backgroundColor: Colors.white,
  },
  timeBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  timeBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: '#807A7A',
  },
  timeBtnTextActive: {
    color: Colors.white,
    fontFamily: FontFamily.medium,
  },
  calendarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    gap: 10,
  },
  calendarBtnActive: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(86, 105, 255, 0.06)',
  },
  calendarBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: '#807A7A',
  },
  locationSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    paddingRight: 14,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 15,
  },
  locationIconOuter: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: 'rgba(86, 105, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  locationIconInner: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationText: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 16,
    color: '#141736',
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  priceValue: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    color: '#3F38DD',
  },
  histogramRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 4,
    height: 54,
    marginBottom: 2,
    paddingHorizontal: 24,
  },
  histogramBar: {
    width: 14,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    backgroundColor: '#E7E7E7',
  },
  histogramBarActive: {
    backgroundColor: 'rgba(86, 105, 255, 0.25)',
  },
  sliderTrack: {
    height: 4,
    backgroundColor: 'rgba(86, 105, 255, 0.2)',
    borderRadius: 2,
    position: 'relative',
    marginVertical: 14,
    marginHorizontal: 14,
  },
  sliderFill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  sliderHandle: {
    position: 'absolute',
    top: -16,
    width: 35,
    height: 35,
    borderRadius: 9,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  priceControlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  priceControlGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  priceControlLabel: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.textSecondary,
  },
  stepBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepVal: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Colors.textPrimary,
    minWidth: 38,
    textAlign: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    paddingHorizontal: Layout.screenPaddingH,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
    gap: 16,
  },
  resetBtn: {
    width: 130,
    height: 58,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetBtnText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.textPrimary,
    letterSpacing: 1,
  },
  applyBtn: {
    flex: 1,
    height: 58,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.lg,
  },
  applyBtnText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.white,
    letterSpacing: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  pickerModal: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius['2xl'],
    padding: Spacing.xl,
    ...Shadow.lg,
  },
  pickerTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  pickerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  pickerOptionText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  pickerOptionTextActive: {
    fontFamily: FontFamily.semiBold,
    color: Colors.primary,
  },
});
