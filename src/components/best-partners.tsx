import { router } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { RestaurantCard } from '@/components/restaurant-card';
import { Card } from '@/components/ui/card';
import { restaurants } from '@/data/restaurants';

export function BestPartners() {
  return (
    <Card title="Best Partners" onSeeAll={() => router.push('/partners')}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.partners}>
        {restaurants.slice(0, 5).map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} compact />
        ))}
      </ScrollView>
    </Card>
  );
}

const styles = StyleSheet.create({ partners: { gap: 16, padding: 20 } });
