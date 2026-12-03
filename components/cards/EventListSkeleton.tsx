import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Skeleton from '../common/Skeleton';
import { Colors } from '../../constants/Colors';
import { Spacing, BorderRadius } from '../../constants/Spacing';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.65;

export function EventCardSkeleton() {
  return (
    <View style={styles.cardContainer}>
      <Skeleton height={130} borderRadius={BorderRadius.lg} style={styles.imageSkeleton} />
      <Skeleton width={120} height={16} style={styles.titleSkeleton} />
      <View style={styles.row}>
        <Skeleton width={40} height={40} borderRadius={20} />
        <View style={styles.rowContent}>
          <Skeleton width={80} height={14} />
          <Skeleton width={60} height={12} style={{ marginTop: 4 }} />
        </View>
      </View>
    </View>
  );
}

export function EventListItemSkeleton() {
  return (
    <View style={styles.listItemContainer}>
      <Skeleton width={90} height={90} borderRadius={BorderRadius.lg} />
      <View style={styles.listContent}>
        <Skeleton width={100} height={12} style={{ marginBottom: 6 }} />
        <Skeleton width="100%" height={16} style={{ marginBottom: 8 }} />
        <Skeleton width="80%" height={14} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: CARD_WIDTH,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.sm,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  imageSkeleton: {
    marginBottom: Spacing.sm,
  },
  titleSkeleton: {
    marginBottom: Spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowContent: {
    marginLeft: Spacing.sm,
    flex: 1,
  },
  listItemContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.sm,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  listContent: {
    flex: 1,
    paddingLeft: Spacing.md,
    justifyContent: 'center',
  },
});
