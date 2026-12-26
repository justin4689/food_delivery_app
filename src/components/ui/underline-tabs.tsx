import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors } from '@/constants/theme';

type UnderlineTabsProps<T extends string> = {
  tabs: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  style?: StyleProp<ViewStyle>;
};

export function UnderlineTabs<T extends string>({ tabs, value, onChange, style }: UnderlineTabsProps<T>) {
  return (
    <View style={[styles.row, style]} accessibilityRole="tablist">
      {tabs.map((tab) => {
        const selected = tab.id === value;
        return (
          <Pressable
            key={tab.id}
            testID={`tab-${tab.id}`}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(tab.id)}
            style={styles.tab}>
            <AppText color={selected ? Colors.primary : Colors.ink} numberOfLines={1}>
              {tab.label}
            </AppText>
            <View style={[styles.indicator, selected ? styles.indicatorActive : null]} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 15, borderBottomWidth: 1, borderBottomColor: Colors.line },
  tab: { flex: 1, height: 58, alignItems: 'center', justifyContent: 'center' },
  indicator: { position: 'absolute', left: 0, right: 0, bottom: -1, height: 2, borderRadius: 1 },
  indicatorActive: { backgroundColor: Colors.primary },
});
