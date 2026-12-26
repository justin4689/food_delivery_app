import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AuthScreen } from '@/components/auth-screen';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { isStrongPassword } from '@/utils/validation';

export default function ResetPasswordScreen() {
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  return (
    <AuthScreen title="Reset your password" subtitle="At least 8 characters, with uppercase and lowercase letters">
      <View style={styles.form}>
        <TextField
          placeholder="New Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="new-password"
        />
        <TextField
          placeholder="Confirm Password"
          value={confirmation}
          onChangeText={setConfirmation}
          secureTextEntry
          autoComplete="new-password"
        />
      </View>
      <Button
        title="Update"
        disabled={!isStrongPassword(password) || password !== confirmation}
        onPress={() => router.dismissTo('/login')}
      />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({ form: { gap: 8, marginBottom: 16 } });
