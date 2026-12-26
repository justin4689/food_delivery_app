import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Radius } from '@/constants/theme';

type CardProps = {
  title?: string;
  onSeeAll?: () => void;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** White rounded block with the optional "title / See all" header of the kit. */
export function Card({ title, onSeeAll, children, style }: CardProps) {
  return (
    <View style={[styles.card, style]}>
      {title ? (
        <View style={styles.header}>
          <AppText variant="section">{title}</AppText>
          {onSeeAll ? (
            <Pressable
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel={`See all: ${title}`}
              onPress={onSeeAll}>
              <AppText>See all</AppText>
            </Pressable>
          ) : null}
        </View>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.card,
    borderCurve: 'continuous',
    backgroundColor: Colors.surface,
    overflow: 'hidden',
  },
  header: {
    height: 64,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
});
