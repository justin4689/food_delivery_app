import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { CategoryList } from '@/components/category-list';
import { HomeHeader } from '@/components/home-header';
import { Slider } from '@/components/slider';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { UnderlineTabs } from '@/components/ui/underline-tabs';
import { Colors, Gutter, Radius } from '@/constants/theme';
import { restaurants } from '@/data/restaurants';
import {
  applyFilters,
  defaultFilters,
  describeFilters,
  MAX_DELIVERY_FEE,
  sorts,
  usePreferences,
} from '@/store/preferences';
import { formatPrice, formatRestaurants } from '@/utils/format';

const tabs = [
  { id: 'category', label: 'Category' },
  { id: 'sort', label: 'Sort by' },
  { id: 'price', label: 'Price' },
] as const;

export default function FilterScreen() {
  const { filters, setFilters } = usePreferences();
  const [draft, setDraft] = useState(filters);
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('category');
  const count = applyFilters(restaurants, draft).length;

  const complete = () => {
    setFilters(draft);
    router.back();
  };

  return (
    <View style={styles.screen}>
      <HomeHeader onFilterPress={() => router.back()}>
        <View style={styles.rule} />
        <View style={styles.panel}>
          <UnderlineTabs tabs={tabs} value={tab} onChange={setTab} />
          {tab === 'category' ? (
            <View style={styles.categories}>
              <CategoryList
                value={draft.category}
                onChange={(category) => setDraft({ ...draft, category })}
              />
            </View>
          ) : null}
          {tab === 'sort' ? (
            <View style={styles.sorts}>
              {sorts.map((sort) => {
                const selected = draft.sort === sort.id;
                return (
                  <Pressable
                    key={sort.id}
                    testID={`sort-${sort.id}`}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: selected }}
                    onPress={() => setDraft({ ...draft, sort: sort.id })}
                    style={styles.sort}>
                    <Icon name={sort.icon} />
                    <AppText variant="body" color={Colors.ink} style={styles.flex}>
                      {sort.label}
                    </AppText>
                    {selected ? <Icon name="check-circle" color={Colors.primary} /> : null}
                  </Pressable>
                );
              })}
            </View>
          ) : null}
          {tab === 'price' ? (
            <View style={styles.price}>
              <AppText variant="section">Max Delivery Fee</AppText>
              <View style={styles.priceBox}>
                <View style={styles.priceRow}>
                  <AppText variant="title">{formatPrice(draft.maxDeliveryFee)}</AppText>
                  <AppText variant="title">{formatPrice(MAX_DELIVERY_FEE)}</AppText>
                </View>
                <Slider
                  label="Max delivery fee"
                  value={draft.maxDeliveryFee}
                  max={MAX_DELIVERY_FEE}
                  step={0.5}
                  onChange={(maxDeliveryFee) => setDraft({ ...draft, maxDeliveryFee })}
                />
              </View>
            </View>
          ) : null}
          <View style={styles.actions}>
            {describeFilters(draft).length > 0 ? (
              <Button
                testID="filter-reset"
                title="Reset"
                variant="secondary"
                onPress={() => setDraft(defaultFilters)}
              />
            ) : null}
            <Button
              testID="filter-complete"
              title={count > 0 ? `Show ${formatRestaurants(count)}` : 'No restaurant matches'}
              disabled={count === 0}
              onPress={complete}
              style={styles.flex}
            />
          </View>
        </View>
      </HomeHeader>
      <Pressable
        style={styles.flex}
        accessibilityRole="button"
        accessibilityLabel="Close filters"
        onPress={() => router.back()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: Colors.scrim },
  rule: { height: 1, marginTop: 24, backgroundColor: Colors.line },
  panel: { paddingHorizontal: Gutter },
  categories: { marginHorizontal: -Gutter },
  actions: { flexDirection: 'row', gap: 12 },
  sorts: { gap: 10, paddingVertical: 20 },
  sort: {
    height: 44,
    paddingHorizontal: 12,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
  price: { paddingVertical: 24, gap: 12 },
  priceBox: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 6,
    gap: 6,
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between' },
});
