import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FilterSummary } from '@/components/filter-summary';
import { RestaurantCard } from '@/components/restaurant-card';
import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Colors, Gutter, MaxContentWidth } from '@/constants/theme';
import { restaurants } from '@/data/restaurants';
import { applyFilters, describeFilters, usePreferences } from '@/store/preferences';

export default function PartnersScreen() {
  const insets = useSafeAreaInsets();
  const { filters } = usePreferences();
  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <AppText variant="section" accessibilityRole="header">
          Best Partners
        </AppText>
        <Pressable
          testID="partners-back"
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={() => router.back()}
          style={styles.back}>
          <Icon name="chevron-left" color={Colors.iconDark} />
        </Pressable>
      </View>
      <FlatList
        data={applyFilters(restaurants, filters)}
        keyExtractor={(restaurant) => restaurant.id}
        renderItem={({ item }) => <RestaurantCard restaurant={item} />}
        ListHeaderComponent={describeFilters(filters).length > 0 ? <FilterSummary /> : undefined}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 24 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.surface },
  header: {
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  back: { position: 'absolute', left: 7 },
  list: {
    gap: 24,
    paddingHorizontal: Gutter,
    paddingTop: 24,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
});
