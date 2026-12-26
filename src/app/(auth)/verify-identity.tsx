import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { AuthScreen } from '@/components/auth-screen';
import { OTP_LENGTH, OtpInput } from '@/components/otp-input';
import { Button } from '@/components/ui/button';

export default function VerifyIdentityScreen() {
  const { email = 'your email' } = useLocalSearchParams<{ email?: string }>();
  const [code, setCode] = useState('');
  return (
    <AuthScreen title="Verify your identity" subtitle={`We have just sent a code to\n${email}.`}>
      <OtpInput value={code} onChange={setCode} />
      <Button
        title="Next"
        disabled={code.length < OTP_LENGTH}
        onPress={() => router.push('/reset-password')}
        style={styles.next}
      />
      <Button title="Send again" variant="secondary" onPress={() => setCode('')} />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({ next: { marginTop: 40, marginBottom: 16 } });
