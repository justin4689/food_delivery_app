import { StyleSheet, Text, type TextProps } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

type Variant = keyof typeof variants;

export type AppTextProps = TextProps & {
  variant?: Variant;
  color?: string;
  center?: boolean;
};

export function AppText({ variant = 'label', color, center, style, ...rest }: AppTextProps) {
  return (
    <Text
      style={[variants[variant], color ? { color } : null, center ? styles.center : null, style]}
      {...rest}
    />
  );
}

const variants = StyleSheet.create({
  heading: { fontFamily: Fonts.bold, fontSize: 24, lineHeight: 32, letterSpacing: 0.4, color: Colors.ink },
  name: { fontFamily: Fonts.medium, fontSize: 20, lineHeight: 26, letterSpacing: 0.3, color: Colors.ink },
  section: { fontFamily: Fonts.bold, fontSize: 16, lineHeight: 24, color: Colors.ink },
  title: { fontFamily: Fonts.medium, fontSize: 16, lineHeight: 22, color: Colors.ink },
  label: { fontFamily: Fonts.medium, fontSize: 14, lineHeight: 20, color: Colors.ink },
  body: { fontFamily: Fonts.regular, fontSize: 14, lineHeight: 24, color: Colors.muted },
  caption: { fontFamily: Fonts.medium, fontSize: 12, lineHeight: 20, color: Colors.muted },
});

const styles = StyleSheet.create({ center: { textAlign: 'center' } });
