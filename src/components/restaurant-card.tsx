import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Colors, Radius } from '@/constants/theme';
import type { Restaurant } from '@/data/restaurants';
import { formatDistance, formatShipping } from '@/utils/format';

export function Dot() {
  return <View style={styles.dot} />;
}

export function RatingBadge({ rating, pill }: { rating: number; pill?: boolean }) {
  return (
    <View style={[styles.badge, pill ? styles.badgePill : null]}>
      <Icon name="star" size={16} color={Colors.surface} />
      <AppText variant="caption" color={Colors.surface}>
        {rating.toFixed(1)}
      </AppText>
    </View>
  );
}

export function VerifiedName({ name }: { name: string }) {
  return (
    <View style={styles.name}>
      <AppText variant="name" numberOfLines={1} style={styles.shrink}>
        {name}
      </AppText>
      <Icon name="verified" />
    </View>
  );
}

export function StatusLine({ open, details }: { open: boolean; details: string[] }) {
  return (
    <View style={styles.status}>
      <AppText variant="caption" color={open ? Colors.success : Colors.primary}>
        {open ? 'Open' : 'Closed'}
      </AppText>
      {details.map((detail) => (
        <View key={detail} style={styles.detail}>
          <Dot />
          <AppText variant="caption" numberOfLines={1} style={styles.shrink}>
            {detail}
          </AppText>
        </View>
      ))}
    </View>
  );
}

type RestaurantCardProps = { restaurant: Restaurant; compact?: boolean };

export function RestaurantCard({ restaurant, compact }: RestaurantCardProps) {
  return (
    <Link href={{ pathname: '/restaurant/[id]', params: { id: restaurant.id } }} asChild>
      <Pressable
        testID={`restaurant-${restaurant.id}`}
        accessibilityRole="button"
        accessibilityLabel={restaurant.name}
        style={compact ? styles.compact : null}>
        <Image
          source={restaurant.cover}
          contentFit={restaurant.coverColor ? 'contain' : 'cover'}
          style={[styles.cover, compact ? styles.coverCompact : null, { backgroundColor: restaurant.coverColor }]}
        />
        <VerifiedName name={restaurant.name} />
        <StatusLine open={restaurant.open} details={compact ? [restaurant.address] : restaurant.tags} />
        <View style={styles.infos}>
          <RatingBadge rating={restaurant.rating} pill={compact} />
          <Dot />
          {compact ? null : <Icon name="pin" />}
          <AppText variant="caption" color={Colors.ink}>
            {formatDistance(restaurant.distanceKm)}
          </AppText>
          <Dot />
          {compact ? null : <Icon name="dollar" />}
          <AppText variant="caption" color={Colors.ink} numberOfLines={1} style={styles.shrink}>
            {formatShipping(restaurant.deliveryFee)}
          </AppText>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  dot: { width: 2, height: 2, borderRadius: 1, backgroundColor: Colors.icon },
  badge: {
    height: 24,
    paddingLeft: 4,
    paddingRight: 8,
    gap: 4,
    borderRadius: 8,
    borderCurve: 'continuous',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
  },
  badgePill: { borderRadius: 12 },
  name: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  status: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 },
  compact: { width: 205 },
  cover: {
    width: '100%',
    height: 172,
    marginBottom: 16,
    borderRadius: Radius.card,
    borderCurve: 'continuous',
  },
  coverCompact: { height: 116 },
  infos: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
});
