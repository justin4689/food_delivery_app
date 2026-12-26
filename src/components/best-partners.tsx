import { router } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { RestaurantCard } from '@/components/restaurant-card';
import { Card } from '@/components/ui/card';
import { restaurants } from '@/data/restaurants';
import { applyFilters, usePreferences } from '@/store/preferences';

export function BestPartners() {
  const { filters } = usePreferences();
  const partners = applyFilters(restaurants, filters);
  if (partners.length === 0) return null;
  return (
    <Card title="Best Partners" onSeeAll={() => router.push('/partners')}>
      <ScrollView
        // Back to the first card when the filters change.
        key={JSON.stringify(filters)}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.partners}>
        {partners.slice(0, 5).map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} compact />
        ))}
      </ScrollView>
    </Card>
  );
}

const styles = StyleSheet.create({ partners: { gap: 16, padding: 20 } });
