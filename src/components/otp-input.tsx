import { useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputInstance } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Radius } from '@/constants/theme';

export const OTP_LENGTH = 4;

type OtpInputProps = { value: string; onChange: (value: string) => void };

/** Four boxes drawn over a single hidden input, so paste and SMS autofill work. */
export function OtpInput({ value, onChange }: OtpInputProps) {
  const input = useRef<TextInputInstance>(null);
  const [focused, setFocused] = useState(false);
  return (
    <Pressable onPress={() => input.current?.focus()} style={styles.row}>
      {Array.from({ length: OTP_LENGTH }, (_, index) => {
        const active = index < value.length || (focused && index === value.length);
        return (
          <View key={index} style={styles.box}>
            <AppText variant="section">{value[index] ?? ''}</AppText>
            <View style={[styles.line, active ? styles.lineActive : null]} />
          </View>
        );
      })}
      <TextInput
        ref={input}
        testID="otp-input"
        accessibilityLabel="Verification code"
        value={value}
        onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, OTP_LENGTH))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        maxLength={OTP_LENGTH}
        caretHidden
        style={styles.hidden}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  box: {
    width: 65,
    height: 65,
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: { position: 'absolute', bottom: 0, width: 35, height: 2, borderRadius: 1, backgroundColor: Colors.muted },
  lineActive: { backgroundColor: Colors.primary },
  hidden: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, opacity: 0.01 },
});
