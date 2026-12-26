import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DishRow } from '@/components/dish-row';
import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { TextField } from '@/components/ui/text-field';
import { CardMargin, Colors, Gutter, MaxContentWidth } from '@/constants/theme';
import { dishes } from '@/data/menu';
import { getRestaurant } from '@/data/restaurants';

// The demo menu belongs to one restaurant, so searching its name lists every dish.
const RESTAURANT_ID = 'burger-king';
const restaurantName = getRestaurant(RESTAURANT_ID)?.name ?? '';

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const results = needle
    ? dishes.filter((dish) => `${dish.name} ${dish.kind} ${restaurantName}`.toLowerCase().includes(needle))
    : dishes.filter((dish) => dish.section === 'signature');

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
      <FlatList
        data={results}
        keyExtractor={(dish) => dish.id}
        renderItem={({ item, index }) => (
          <DishRow dish={item} restaurantId={RESTAURANT_ID} last={index === results.length - 1} />
        )}
        ListEmptyComponent={
          <AppText variant="body" center style={styles.empty}>
            No result for “{query.trim()}”.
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
  header: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingLeft: 7, paddingRight: Gutter, marginBottom: 24 },
  field: { flex: 1 },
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
