import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Colors } from '@/constants/theme';

type StarsProps = { value: number; size?: number; gap?: number; onChange?: (value: number) => void };

export function Stars({ value, size = 17, gap = 0, onChange }: StarsProps) {
  return (
    <View style={[styles.row, { gap }]} accessibilityLabel={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const icon = <Icon name="star" size={size} color={star <= value ? Colors.primary : Colors.icon} />;
        return onChange ? (
          <Pressable
            key={star}
            hitSlop={6}
            testID={`star-${star}`}
            accessibilityRole="button"
            accessibilityLabel={`Rate ${star} out of 5`}
            onPress={() => onChange(star)}>
            {icon}
          </Pressable>
        ) : (
          <View key={star}>{icon}</View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row' } });
