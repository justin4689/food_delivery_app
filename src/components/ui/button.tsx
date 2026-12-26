import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Radius } from '@/constants/theme';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  /** Icon pinned to the left edge, used by the social buttons. */
  leading?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function Button({ title, onPress, variant = 'primary', disabled, leading, style, testID }: ButtonProps) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: variant === 'primary' ? Colors.primary : Colors.background },
        style,
        disabled ? styles.disabled : pressed ? styles.pressed : null,
      ]}>
      {leading ? <View style={styles.leading}>{leading}</View> : null}
      <AppText color={variant === 'primary' ? Colors.surface : Colors.ink}>{title}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leading: { position: 'absolute', left: 12 },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.5 },
});
