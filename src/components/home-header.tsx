import { Link, router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Colors, Gutter, Radius } from '@/constants/theme';
import { describeFilters, usePreferences } from '@/store/preferences';
import { useSession } from '@/store/session';

/** Looks like the search field of the kit and opens the search screen. */
export function SearchLink() {
  return (
    <Link href="/search" asChild>
      <Pressable testID="open-search" accessibilityRole="search" accessibilityLabel="Search on Cook" style={styles.search}>
        <Icon name="pin" />
        <AppText variant="body" color={Colors.placeholder}>
          Search on Cook
        </AppText>
      </Pressable>
    </Link>
  );
}

type HomeHeaderProps = {
  /** Replaces the default "open filters" action. */
  onFilterPress?: () => void;
  /** Extra content shown under the delivery row (the filters panel). */
  children?: ReactNode;
};

export function HomeHeader({ onFilterPress, children }: HomeHeaderProps) {
  const insets = useSafeAreaInsets();
  const { address } = useSession();
  const activeCount = describeFilters(usePreferences().filters).length;
  return (
    <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
      <View style={styles.gutter}>
        <SearchLink />
        <View style={styles.row}>
          <Link href="/address" asChild>
            <Pressable accessibilityRole="button" accessibilityLabel={`Delivery to ${address}`} style={styles.delivery}>
              <Icon name="navigate" />
              <View style={styles.shrink}>
                <AppText variant="caption" color={Colors.primary}>
                  Delivery to
                </AppText>
                <View style={styles.address}>
                  <AppText variant="body" color={Colors.ink} numberOfLines={1} style={styles.shrink}>
                    {address}
                  </AppText>
                  <View style={styles.caret} />
                </View>
              </View>
            </Pressable>
          </Link>
          <Pressable
            testID="open-filter"
            accessibilityRole="button"
            accessibilityLabel={activeCount ? `Filter, ${activeCount} active` : 'Filter'}
            onPress={onFilterPress ?? (() => router.push('/filter'))}
            style={styles.filter}>
            <Icon name="filter" />
            <AppText variant="caption" color={Colors.ink}>
              Filter
            </AppText>
            {activeCount ? (
              <View style={styles.badge}>
                <AppText variant="caption" color={Colors.surface}>
                  {activeCount}
                </AppText>
              </View>
            ) : null}
          </Pressable>
        </View>
      </View>
      {children}
      <View style={styles.grabber} />
    </View>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  header: {
    paddingBottom: 16,
    backgroundColor: Colors.surface,
    borderBottomLeftRadius: Radius.sheet,
    borderBottomRightRadius: Radius.sheet,
    borderCurve: 'continuous',
  },
  gutter: { paddingHorizontal: Gutter },
  search: {
    height: 44,
    paddingHorizontal: 12,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 24 },
  delivery: { flexDirection: 'row', alignItems: 'center', gap: 12, flexShrink: 1 },
  address: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  caret: {
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 4,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: Colors.primary,
  },
  filter: {
    height: 40,
    paddingLeft: 10,
    paddingRight: 14,
    gap: 4,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
  badge: {
    minWidth: 20,
    height: 20,
    marginLeft: 4,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    marginTop: 24,
    borderRadius: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
});
