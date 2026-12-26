import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { BestPartners } from '@/components/best-partners';
import { CategoryList } from '@/components/category-list';
import { HomeHeader } from '@/components/home-header';
import { RestaurantCard } from '@/components/restaurant-card';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { UnderlineTabs } from '@/components/ui/underline-tabs';
import { CardMargin, Colors, MaxContentWidth, TabBarSpace } from '@/constants/theme';
import { restaurants, type Restaurant } from '@/data/restaurants';
import { applyFilters, MAX_DELIVERY_FEE, usePreferences } from '@/store/preferences';

const lists = [
  { id: 'nearby', label: 'Nearby' },
  { id: 'sales', label: 'Sales' },
  { id: 'rate', label: 'Rate' },
  { id: 'fast', label: 'Fast' },
] as const;

type ListId = (typeof lists)[number]['id'];

const compare: Record<ListId, (a: Restaurant, b: Restaurant) => number> = {
  nearby: (a, b) => a.distanceKm - b.distanceKm,
  sales: () => 0,
  rate: (a, b) => b.rating - a.rating,
  fast: (a, b) => a.minutes - b.minutes,
};

export default function HomeScreen() {
  const { filters, setFilters } = usePreferences();
  const [list, setList] = useState<ListId | null>(null);

  // Until a tab is pressed, the order chosen in the filters wins.
  const filtered = applyFilters(restaurants, filters).filter((item) => list !== 'sales' || item.discount);
  const visible = list ? filtered.toSorted(compare[list]) : filtered;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <HomeHeader />
      <View style={styles.cards}>
        <Card title="Category" onSeeAll={() => router.push('/filter')}>
          <CategoryList value={filters.category} onChange={(category) => setFilters({ ...filters, category })} />
        </Card>

        <BestPartners />

        <Card>
          <UnderlineTabs tabs={lists} value={list ?? 'nearby'} onChange={setList} style={styles.tabs} />
          {visible.map((restaurant, index) => (
            <View key={restaurant.id} style={[styles.item, index > 0 ? styles.separator : null]}>
              <RestaurantCard restaurant={restaurant} />
            </View>
          ))}
          {visible.length === 0 ? (
            <View style={styles.empty}>
              <AppText variant="body" center>
                No restaurant matches your filters.
              </AppText>
              <Button
                title="Reset filters"
                variant="secondary"
                onPress={() => {
                  setList(null);
                  setFilters({ category: null, sort: 'recommended', maxDeliveryFee: MAX_DELIVERY_FEE });
                }}
              />
            </View>
          ) : null}
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { paddingBottom: TabBarSpace },
  cards: { gap: 16, padding: CardMargin, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' },
  tabs: { paddingHorizontal: 20 },
  item: { padding: 20 },
  separator: { borderTopWidth: 1, borderTopColor: Colors.line },
  empty: { padding: 20, gap: 16 },
});
