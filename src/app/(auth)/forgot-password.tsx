import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AuthScreen } from '@/components/auth-screen';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { isEmail } from '@/utils/validation';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  return (
    <AuthScreen title="Password Recovery" subtitle="Enter your email to recover your password">
      <View style={styles.form}>
        <TextField
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          valid={isEmail(email)}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          autoComplete="email"
        />
      </View>
      <Button
        title="Next"
        disabled={!isEmail(email)}
        onPress={() => router.push({ pathname: '/verify-identity', params: { email: email.trim() } })}
      />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({ form: { marginBottom: 16 } });
