import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { StatusLine, VerifiedName } from '@/components/restaurant-card';
import { AppText } from '@/components/ui/app-text';
import { Colors, Radius } from '@/constants/theme';
import type { Restaurant } from '@/data/restaurants';
import { formatDistance, formatShipping } from '@/utils/format';

/** Search result for a restaurant, laid out like `DishRow`. */
export function RestaurantRow({ restaurant, last }: { restaurant: Restaurant; last?: boolean }) {
  return (
    <Link href={{ pathname: '/restaurant/[id]', params: { id: restaurant.id } }} asChild>
      <Pressable
        testID={`result-${restaurant.id}`}
        accessibilityRole="button"
        accessibilityLabel={restaurant.name}
        style={last ? styles.row : styles.separatedRow}>
        <Image source={restaurant.tile ?? restaurant.cover} style={styles.image} />
        <View style={styles.texts}>
          <VerifiedName name={restaurant.name} />
          <StatusLine open={restaurant.open} details={[restaurant.kind]} />
          <AppText variant="caption" numberOfLines={1}>
            {formatDistance(restaurant.distanceKm)} · {formatShipping(restaurant.deliveryFee)}
          </AppText>
        </View>
      </Pressable>
    </Link>
  );
}

// `Link asChild` refuses an array of styles, so each variant is one plain object.
const row = { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 18 } as const;

const styles = StyleSheet.create({
  row,
  separatedRow: { ...row, borderBottomWidth: 1, borderBottomColor: Colors.line },
  image: { width: 80, height: 80, borderRadius: Radius.card },
  texts: { flex: 1, gap: 4 },
});
