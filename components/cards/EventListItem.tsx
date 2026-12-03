import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { Spacing, BorderRadius, Shadow } from '../../constants/Spacing';
import { FontFamily, FontSize } from '../../constants/Typography';
import { Event } from '../../constants/MockData';
import { useEventStore } from '../../constants/eventStore';

interface EventListItemProps {
  item: Event;
  onPress: () => void;
  showLocation?: boolean;
  showBookmark?: boolean;
}

export default function EventListItem({
  item,
  onPress,
  showLocation = true,
  showBookmark = true,
}: EventListItemProps) {
  const bookmarkedEventIds = useEventStore((state) => state.bookmarkedEventIds);
  const toggleBookmark = useEventStore((state) => state.toggleBookmark);
  const isBookmarked = bookmarkedEventIds.includes(item.id);

  return (
    <TouchableOpacity style={styles.nearbyCard} activeOpacity={0.85} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.nearbyImage} />
      <View style={styles.nearbyContent}>
        <Text style={styles.nearbyDate}>
          {item.date} • {item.time}
        </Text>
        <Text style={styles.nearbyTitle} numberOfLines={2}>
          {item.title}
        </Text>
        {showLocation && (
          <View style={styles.nearbyLocation}>
            <Ionicons name="location" size={14} color={Colors.textSecondary} />
            <Text style={styles.nearbyLocationText} numberOfLines={1}>
              {item.location}
            </Text>
          </View>
        )}
      </View>
      {showBookmark && (
        <TouchableOpacity
          style={styles.nearbyBookmark}
          onPress={() => toggleBookmark(item.id)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
            size={18}
            color={isBookmarked ? Colors.coral : Colors.textSecondary}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  nearbyCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
    alignItems: 'center',
    ...Shadow.sm,
  },
  nearbyImage: {
    width: 79,
    height: 92,
    borderRadius: BorderRadius.lg,
  },
  nearbyContent: {
    flex: 1,
    marginLeft: Spacing.md,
    justifyContent: 'center',
  },
  nearbyDate: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.xs,
    color: Colors.primary,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  nearbyTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
    marginBottom: 6,
    lineHeight: 20,
  },
  nearbyLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  nearbyLocationText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    flex: 1,
  },
  nearbyBookmark: {
    alignSelf: 'flex-start',
    padding: Spacing.xs,
  },
});
