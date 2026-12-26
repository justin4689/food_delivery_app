import { TabList, Tabs, TabSlot, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/ui/icon';
import { Colors, Radius } from '@/constants/theme';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs style={styles.tabs}>
      <TabSlot />
      <TabList style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <TabTrigger name="home" href="/" asChild>
          <TabButton icon="tab-home" label="Home" />
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" asChild>
          <TabButton icon="tab-explore" label="Explore" />
        </TabTrigger>
        <TabTrigger name="orders" href="/orders" asChild>
          <TabButton icon="tab-orders" label="Orders" />
        </TabTrigger>
        <TabTrigger name="profile" href="/profile" asChild>
          <TabButton icon="tab-profile" label="Profile" />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & { icon: IconName; label: string };

function TabButton({ icon, label, isFocused, ...props }: TabButtonProps) {
  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: isFocused }}
      style={styles.button}>
      <Icon name={icon} size={35} color={isFocused ? Colors.primary : Colors.icon} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabs: { flex: 1, backgroundColor: Colors.background },
  bar: {
    // Slides under the rounded corners so the page shows behind them.
    marginTop: -Radius.sheet,
    paddingTop: 10,
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.sheet,
    borderTopRightRadius: Radius.sheet,
    borderCurve: 'continuous',
  },
  button: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 44 },
});
