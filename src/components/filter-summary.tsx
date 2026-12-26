import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Radius } from '@/constants/theme';
import { restaurants } from '@/data/restaurants';
import { applyFilters, defaultFilters, describeFilters, usePreferences } from '@/store/preferences';
import { formatRestaurants } from '@/utils/format';

type FilterSummaryProps = {
  /** Off on the search screen, where the list below holds more than restaurants. */
  showCount?: boolean;
};

/** Tells which filters are on and how many restaurants are left. Hidden when there is none. */
export function FilterSummary({ showCount = true }: FilterSummaryProps) {
  const { filters, setFilters } = usePreferences();
  const labels = describeFilters(filters);
  if (labels.length === 0) return null;
  const count = applyFilters(restaurants, filters).length;
  const title = count === 0 ? 'No restaurant matches' : showCount ? formatRestaurants(count) : 'Active filters';
  return (
    <View style={styles.row}>
      <View style={styles.texts} accessibilityLiveRegion="polite">
        <AppText variant="title">{title}</AppText>
        <AppText variant="caption" numberOfLines={2}>
          {labels.join(' · ')}
        </AppText>
      </View>
      <Pressable
        testID="clear-filters"
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Clear filters"
        onPress={() => setFilters(defaultFilters)}>
        <AppText color={Colors.primary}>Clear</AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.card,
    borderCurve: 'continuous',
    backgroundColor: Colors.cream,
  },
  texts: { flex: 1, gap: 2 },
});
