import { Link, router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AuthScreen, SocialButtons } from '@/components/auth-screen';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { Colors } from '@/constants/theme';
import { isEmail } from '@/utils/validation';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const toAddress = () => router.push('/address');

  return (
    <AuthScreen
      title="Welcome Back"
      subtitle={
        <>
          Hello, sign in to continue!{'\n'}Or{' '}
          <Link href="/register" style={styles.link}>
            Create new account
          </Link>
        </>
      }>
      <View style={styles.form}>
        <TextField
          testID="login-email"
          placeholder="Username or Email"
          value={email}
          onChangeText={setEmail}
          valid={isEmail(email)}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          autoComplete="email"
        />
        <TextField
          testID="login-password"
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="current-password"
        />
      </View>
      <Button testID="login-submit" title="Sign in" disabled={!email.trim() || !password} onPress={toAddress} />
      <Link href="/forgot-password" style={styles.forgot}>
        <AppText variant="caption" color={Colors.primary}>
          Forgot Password?
        </AppText>
      </Link>
      <SocialButtons onPress={toAddress} />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  form: { gap: 8, marginBottom: 16 },
  link: { color: Colors.primary },
  forgot: { alignSelf: 'center', marginTop: 16 },
});
