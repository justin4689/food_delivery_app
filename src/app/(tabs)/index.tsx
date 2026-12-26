import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { BestPartners } from '@/components/best-partners';
import { CategoryList } from '@/components/category-list';
import { FilterSummary } from '@/components/filter-summary';
import { HomeHeader } from '@/components/home-header';
import { RestaurantCard } from '@/components/restaurant-card';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { UnderlineTabs } from '@/components/ui/underline-tabs';
import { CardMargin, Colors, MaxContentWidth, TabBarSpace } from '@/constants/theme';
import { restaurants } from '@/data/restaurants';
import { applyFilters, defaultFilters, usePreferences, type SortId } from '@/store/preferences';

// Shortcuts to the "Sort by" choices of the filter screen.
const lists: { id: SortId; label: string }[] = [
  { id: 'nearby', label: 'Nearby' },
  { id: 'deals', label: 'Sales' },
  { id: 'popular', label: 'Rate' },
  { id: 'fastest', label: 'Fast' },
];

export default function HomeScreen() {
  const { filters, setFilters } = usePreferences();
  const visible = applyFilters(restaurants, filters);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <HomeHeader />
      <View style={styles.cards}>
        <Card title="Category" onSeeAll={() => router.push('/filter')}>
          <CategoryList value={filters.category} onChange={(category) => setFilters({ ...filters, category })} />
        </Card>

        <FilterSummary />

        <BestPartners />

        <Card>
          <UnderlineTabs
            tabs={lists}
            value={filters.sort}
            onChange={(sort) => setFilters({ ...filters, sort })}
            style={styles.tabs}
          />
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
              <Button title="Reset filters" variant="secondary" onPress={() => setFilters(defaultFilters)} />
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
