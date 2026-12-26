import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { BestPartners } from '@/components/best-partners';
import { HomeHeader } from '@/components/home-header';
import { StatusLine, VerifiedName } from '@/components/restaurant-card';
import { CardMargin, Colors, MaxContentWidth, Radius, TabBarSpace } from '@/constants/theme';
import { restaurants } from '@/data/restaurants';

const brands = restaurants.filter((restaurant) => restaurant.tile);

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <HomeHeader />
      <View style={styles.cards}>
        <BestPartners />
        <View style={styles.grid}>
          {brands.map((restaurant) => (
            <Link
              key={restaurant.id}
              href={{ pathname: '/restaurant/[id]', params: { id: restaurant.id } }}
              asChild>
              <Pressable accessibilityRole="button" accessibilityLabel={restaurant.name} style={styles.brand}>
                <Image source={restaurant.tile} style={styles.tile} />
                <VerifiedName name={restaurant.name} />
                <StatusLine open={restaurant.open} details={[restaurant.kind]} />
              </Pressable>
            </Link>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { paddingBottom: TabBarSpace },
  cards: { gap: 16, padding: CardMargin, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 16 },
  brand: {
    width: '47.8%',
    padding: 12,
    borderRadius: Radius.card,
    borderCurve: 'continuous',
    backgroundColor: Colors.surface,
  },
  tile: { width: '100%', aspectRatio: 140.5 / 190, borderRadius: 12, marginBottom: 12 },
});
