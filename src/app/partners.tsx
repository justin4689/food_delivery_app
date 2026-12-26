import { StyleSheet, View } from 'react-native';

import { RestaurantCard } from '@/components/restaurant-card';
import { SheetScreen } from '@/components/sheet-screen';
import { Gutter } from '@/constants/theme';
import { restaurants } from '@/data/restaurants';

export default function PartnersScreen() {
  return (
    <SheetScreen title="Best Partners">
      <View style={styles.list}>
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </View>
    </SheetScreen>
  );
}

const styles = StyleSheet.create({ list: { gap: 20, paddingHorizontal: Gutter, paddingTop: 24 } });
