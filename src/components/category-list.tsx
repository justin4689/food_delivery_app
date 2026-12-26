import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Colors } from '@/constants/theme';
import { categories, type CategoryId } from '@/data/restaurants';

type CategoryListProps = { value: CategoryId | null; onChange: (id: CategoryId | null) => void };

export function CategoryList({ value, onChange }: CategoryListProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {categories.map((category) => {
        const selected = value === category.id;
        return (
          <Pressable
            key={category.id}
            testID={`category-${category.id}`}
            accessibilityRole="button"
            accessibilityLabel={category.name}
            accessibilityState={{ selected }}
            onPress={() => onChange(selected ? null : category.id)}
            style={styles.item}>
            <View style={[styles.circle, selected ? styles.selected : null]}>
              {'photo' in category ? (
                <Image source={category.photo} style={styles.photo} />
              ) : (
                <Icon name={category.icon} size={42} />
              )}
            </View>
            <AppText variant="caption" color={selected ? Colors.primary : Colors.ink} center>
              {category.name}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Narrow enough for a fourth category to show that the row scrolls.
  row: { gap: 16, paddingHorizontal: 20, paddingVertical: 20, flexGrow: 1, justifyContent: 'center' },
  item: { gap: 8 },
  circle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 2,
    borderColor: Colors.cream,
    backgroundColor: Colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: { width: 72, height: 72, borderRadius: 36 },
  selected: { borderColor: Colors.primary },
});
