import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DishRow } from '@/components/dish-row';
import { FilterSummary } from '@/components/filter-summary';
import { RestaurantRow } from '@/components/restaurant-row';
import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { TextField } from '@/components/ui/text-field';
import { CardMargin, Colors, Gutter, MaxContentWidth } from '@/constants/theme';
import { dishes, POPULAR, type Dish } from '@/data/menu';
import { categories, restaurants, type Restaurant } from '@/data/restaurants';
import { applyFilters, usePreferences } from '@/store/preferences';

type Result = { key: string; restaurant: Restaurant; dish?: Dish };

const matches = (needle: string, ...texts: string[]) => texts.join(' ').toLowerCase().includes(needle);

/** Restaurants first, then dishes, each offered by the best placed restaurant that sells it. */
function search(needle: string, available: Restaurant[]): Result[] {
  const places = needle
    ? available.filter((item) => {
        const category = categories.find(({ id }) => id === item.category)?.name ?? '';
        return matches(needle, item.name, item.kind, category, ...item.tags);
      })
    : [];
  const food = dishes.flatMap((dish) => {
    const sellers = available.filter((item) => dish.menus.includes(item.menu));
    const named = needle ? sellers.find((item) => matches(needle, item.name)) : undefined;
    const restaurant = named ?? sellers[0];
    const found = needle ? named || matches(needle, dish.name, dish.kind) : dish.section === POPULAR;
    return restaurant && found ? [{ key: `dish-${dish.id}`, restaurant, dish }] : [];
  });
  return [...places.map((restaurant) => ({ key: restaurant.id, restaurant })), ...food];
}

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { filters } = usePreferences();
  const [query, setQuery] = useState('');
  const results = search(query.trim().toLowerCase(), applyFilters(restaurants, filters));

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <View style={styles.header}>
        <Pressable hitSlop={12} accessibilityRole="button" accessibilityLabel="Back" onPress={() => router.back()}>
          <Icon name="chevron-left" color={Colors.iconDark} />
        </Pressable>
        <View style={styles.field}>
          <TextField
            testID="search-input"
            placeholder="Search on Cook"
            value={query}
            onChangeText={setQuery}
            onClear={() => setQuery('')}
            autoFocus
            autoCorrect={false}
            returnKeyType="search"
          />
        </View>
      </View>
      <View style={styles.summary}>
        <FilterSummary showCount={false} />
      </View>
      <FlatList
        data={results}
        keyExtractor={(item) => item.key}
        renderItem={({ item: { dish, restaurant }, index }) => {
          const last = index === results.length - 1;
          return dish ? (
            <DishRow dish={dish} restaurantId={restaurant.id} restaurantName={restaurant.name} last={last} />
          ) : (
            <RestaurantRow restaurant={restaurant} last={last} />
          );
        }}
        ListEmptyComponent={
          <AppText variant="body" center style={styles.empty}>
            {query.trim() ? `No result for “${query.trim()}”.` : 'Nothing matches your filters.'}
          </AppText>
        }
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[styles.list, { marginBottom: insets.bottom + 16 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.surface },
  header: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingLeft: 7, paddingRight: Gutter, marginBottom: 16 },
  field: { flex: 1 },
  summary: { marginHorizontal: CardMargin, marginBottom: 12 },
  list: {
    marginHorizontal: CardMargin,
    paddingHorizontal: 16,
    maxWidth: MaxContentWidth,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: 20,
    borderCurve: 'continuous',
  },
  empty: { paddingVertical: 32 },
});
