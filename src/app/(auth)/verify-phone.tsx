import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { AuthScreen } from '@/components/auth-screen';
import { OTP_LENGTH, OtpInput } from '@/components/otp-input';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Colors } from '@/constants/theme';

export default function VerifyPhoneScreen() {
  const { phone = '+12025550132' } = useLocalSearchParams<{ phone?: string }>();
  const [code, setCode] = useState('');
  return (
    <AuthScreen title="Verify phone number" subtitle={`We have just sent a code to ${phone}.`}>
      <OtpInput value={code} onChange={setCode} />
      <Button
        title="Next"
        disabled={code.length < OTP_LENGTH}
        onPress={() => router.push('/address')}
        style={styles.next}
      />
      <Button title="Send again" variant="secondary" onPress={() => setCode('')} />
      <AppText variant="caption" center style={styles.terms}>
        By signing up you agree to{'\n'}
        <AppText variant="caption" color={Colors.primary}>
          our terms of service and privacy policy.
        </AppText>
      </AppText>
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  next: { marginTop: 40, marginBottom: 16 },
  terms: { marginTop: 16 },
});
