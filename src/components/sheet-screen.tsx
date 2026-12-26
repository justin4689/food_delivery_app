import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Colors, MaxContentWidth, Radius } from '@/constants/theme';

type SheetScreenProps = { title?: string; footer?: ReactNode; children: ReactNode };

/** White rounded page used by every screen the kit presents as a sheet. */
export function SheetScreen({ title, footer, children }: SheetScreenProps) {
  const insets = useSafeAreaInsets();
  return (
    // On iOS the native modal is already a rounded sheet placed below the status bar.
    <View style={[styles.screen, { paddingTop: Platform.OS === 'ios' ? 0 : insets.top }]}>
      <View style={styles.sheet}>
        <View style={styles.grabber} />
        {title ? (
          <View style={styles.header}>
            <AppText variant="section" accessibilityRole="header">
              {title}
            </AppText>
          </View>
        ) : null}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.content, { paddingBottom: footer ? 24 : insets.bottom + 24 }]}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets>
          {children}
        </ScrollView>
        {footer ? <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>{footer}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  sheet: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.sheet,
    borderTopRightRadius: Radius.sheet,
    borderCurve: 'continuous',
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    marginTop: 16,
    borderRadius: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  header: {
    paddingVertical: 22,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  scroll: { flex: 1 },
  content: { flexGrow: 1, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' },
  footer: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingHorizontal: 35, paddingTop: 12 },
});
