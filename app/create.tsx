/**
 * Create New Event Screen — Cover Image Picker + GPS Location Picker
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Colors } from '../constants/Colors';
import { Spacing, BorderRadius, Layout, Shadow } from '../constants/Spacing';
import { FontFamily, FontSize } from '../constants/Typography';
import { CATEGORIES } from '../constants/MockData';
import { useEventStore } from '../constants/eventStore';
import LocationPickerModal from '../components/modals/LocationPickerModal';

const DEFAULT_COVER = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800';

export default function CreateEventScreen() {
  const router = useRouter();
  const addEvent = useEventStore((state) => state.addEvent);
  const user = useEventStore((state) => state.user);
  const selectedLocation = useEventStore((state) => state.selectedLocation);
  const selectedCoords = useEventStore((state) => state.selectedCoords);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('music');
  const [date, setDate] = useState('Jun 25');
  const [time, setTime] = useState('7:00 PM');
  const [locationName, setLocationName] = useState('');
  const [location, setLocation] = useState(selectedLocation || 'New York, USA');
  const [coords, setCoords] = useState(selectedCoords || { latitude: 40.7128, longitude: -74.006 });
  const [price, setPrice] = useState('40');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState<string>(DEFAULT_COVER);
  const [showLocationModal, setShowLocationModal] = useState(false);

  const handlePickCover = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Chưa cấp quyền ảnh', 'Vui lòng cấp quyền truy cập thư viện ảnh để chọn ảnh bìa.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      setCoverImage(result.assets[0].uri);
    }
  };

  const handleCreate = () => {
    if (!title.trim() || !locationName.trim()) {
      Alert.alert('Missing Info', 'Please enter at least an event title and venue name.');
      return;
    }

    const numericPrice = Math.max(0, Number(price) || 0);
    const newId = `custom-${Date.now()}`;

    addEvent({
      id: newId,
      title: title.trim(),
      date: date.trim() || 'Jun 25',
      time: time.trim() || '7:00 PM',
      fullDate: `${date.trim() || '25 June'}, 2026`,
      fullTime: `Thursday, ${time.trim() || '7:00 PM'}`,
      locationName: locationName.trim(),
      location: location.trim() || 'New York, USA',
      city: location.trim() || 'New York, USA',
      placeType: category === 'food' ? 'restaurant' : 'event',
      image: coverImage,
      category,
      price: numericPrice,
      isFree: numericPrice === 0,
      goingCount: 1,
      organizer: user.name,
      organizerAvatar: user.avatar,
      latitude: coords.latitude,
      longitude: coords.longitude,
      description:
        description.trim() ||
        'Join us for an unforgettable community event with great people, food, and live entertainment.',
      attendees: [user.avatar],
    });

    Alert.alert('Event Published!', `"${title.trim()}" is now live on EventHub.`, [
      { text: 'View Event', onPress: () => router.replace(`/event/${newId}` as any) },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Create Event</Text>
      </View>

      <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false}>
        {/* Cover Image Picker */}
        <TouchableOpacity style={styles.coverPicker} activeOpacity={0.85} onPress={handlePickCover}>
          <Image source={{ uri: coverImage }} style={styles.coverImage} />
          <View style={styles.coverOverlay}>
            <Ionicons name="image-outline" size={20} color={Colors.white} />
            <Text style={styles.coverOverlayText}>Change Cover Photo</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.label}>Event Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Summer Indie Music Night"
          placeholderTextColor={Colors.textHint}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Category</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.catPill, active && { backgroundColor: cat.color, borderColor: cat.color }]}
                onPress={() => setCategory(cat.id)}
              >
                <Ionicons name={cat.icon as any} size={16} color={active ? Colors.white : cat.color} />
                <Text style={[styles.catText, active && { color: Colors.white }]}>{cat.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Date</Text>
            <TextInput style={styles.input} value={date} onChangeText={setDate} placeholder="Jun 25" />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Time</Text>
            <TextInput style={styles.input} value={time} onChangeText={setTime} placeholder="7:00 PM" />
          </View>
        </View>

        <Text style={styles.label}>Venue Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Gala Convention Center"
          placeholderTextColor={Colors.textHint}
          value={locationName}
          onChangeText={setLocationName}
        />

        <Text style={styles.label}>City / Location</Text>
        <TouchableOpacity
          style={styles.locationBtn}
          activeOpacity={0.8}
          onPress={() => setShowLocationModal(true)}
        >
          <Ionicons name="location" size={18} color={Colors.primary} />
          <Text style={styles.locationBtnText}>{location}</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textHint} />
        </TouchableOpacity>

        <Text style={styles.label}>Ticket Price (USD, 0 for Free)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
          placeholder="40"
        />

        <Text style={styles.label}>About Event</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          multiline
          placeholder="Describe your event..."
          placeholderTextColor={Colors.textHint}
          value={description}
          onChangeText={setDescription}
        />

        <TouchableOpacity style={styles.publishBtn} activeOpacity={0.9} onPress={handleCreate}>
          <Text style={styles.publishText}>PUBLISH EVENT</Text>
          <Ionicons name="arrow-forward" size={18} color={Colors.white} />
        </TouchableOpacity>
      </ScrollView>

      <LocationPickerModal
        visible={showLocationModal}
        currentLocation={location}
        onClose={() => setShowLocationModal(false)}
        onSelect={(payload) => {
          setLocation(payload.label);
          if (payload.latitude != null && payload.longitude != null) {
            setCoords({ latitude: payload.latitude, longitude: payload.longitude });
          }
        }}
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
  form: { paddingHorizontal: Layout.screenPaddingH, paddingBottom: 60 },
  coverPicker: {
    height: 150,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  coverOverlay: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(18, 13, 38, 0.72)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
  },
  coverOverlayText: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Colors.white,
  },
  label: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
    marginBottom: 6,
    marginTop: Spacing.md,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: 14,
    height: 50,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: 14,
    height: 50,
    gap: 10,
  },
  locationBtnText: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  textarea: {
    height: 100,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  catRow: { gap: 10, paddingVertical: 4 },
  catPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  catText: { fontFamily: FontFamily.medium, fontSize: 13, color: Colors.textPrimary },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  publishBtn: {
    marginTop: Spacing.xl,
    height: 56,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    ...Shadow.lg,
  },
  publishText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.white,
    letterSpacing: 1,
  },
});
