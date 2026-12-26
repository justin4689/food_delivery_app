import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Dot } from '@/components/restaurant-card';
import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Colors, Radius } from '@/constants/theme';
import type { Dish } from '@/data/menu';
import { usePreferences } from '@/store/preferences';
import { formatPrice } from '@/utils/format';

type DishRowProps = { dish: Dish; restaurantId: string; restaurantName?: string; last?: boolean };

export function DishRow({ dish, restaurantId, restaurantName, last }: DishRowProps) {
  const { favorites, toggleFavorite } = usePreferences();
  const favorite = favorites.includes(dish.id);
  return (
    <View style={[styles.row, last ? null : styles.separator]}>
      <Link href={{ pathname: '/dish/[id]', params: { id: dish.id, restaurantId } }} asChild>
        <Pressable
          testID={`dish-${dish.id}`}
          accessibilityRole="button"
          accessibilityLabel={`${dish.name}, ${formatPrice(dish.price)}`}
          style={styles.main}>
          <Image source={dish.image} style={styles.image} />
          <View style={styles.texts}>
            <AppText variant="title" numberOfLines={1}>
              {dish.name}
            </AppText>
            <View style={styles.infos}>
              <AppText variant="caption" color={Colors.primary}>
                {formatPrice(dish.price)}
              </AppText>
              <Dot />
              <AppText variant="caption" numberOfLines={1} style={styles.shrink}>
                {restaurantName ?? dish.kind}
              </AppText>
            </View>
          </View>
        </Pressable>
      </Link>
      <Pressable
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel={`Favorite ${dish.name}`}
        accessibilityState={{ selected: favorite }}
        onPress={() => toggleFavorite(dish.id)}>
        <Icon name="star" color={favorite ? Colors.primary : Colors.icon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 18 },
  separator: { borderBottomWidth: 1, borderBottomColor: Colors.line },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 16 },
  image: { width: 80, height: 80, borderRadius: Radius.card },
  texts: { flex: 1, gap: 8 },
  shrink: { flexShrink: 1 },
  infos: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
