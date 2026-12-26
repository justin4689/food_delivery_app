import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors } from '@/constants/theme';

type LabeledFieldProps = { label: string; last?: boolean; children: ReactNode };

export function LabeledField({ label, last, children }: LabeledFieldProps) {
  return (
    <View style={[styles.field, last ? null : styles.separator]}>
      <AppText variant="body" color={Colors.icon}>
        {label}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 10, paddingVertical: 24 },
  separator: { borderBottomWidth: 1, borderBottomColor: Colors.line },
});
