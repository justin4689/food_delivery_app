import { Link, router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AuthScreen, SocialButtons } from '@/components/auth-screen';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { Colors } from '@/constants/theme';
import { useSession } from '@/store/session';
import { isEmail } from '@/utils/validation';

export default function RegisterScreen() {
  const { updateUser } = useSession();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = () => {
    updateUser({ name: name.trim(), email: email.trim() });
    router.push('/phone');
  };

  return (
    <AuthScreen
      title="Hello! Create Account"
      subtitle={
        <>
          Already have an account?{' '}
          <Link href="/login" dismissTo style={styles.link}>
            Sign in
          </Link>
        </>
      }>
      <View style={styles.form}>
        <TextField
          placeholder="Your name"
          value={name}
          onChangeText={setName}
          valid={name.trim().length > 1}
          autoComplete="name"
        />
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
        <TextField
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="new-password"
        />
      </View>
      <Button title="Sign up" disabled={!name.trim() || !isEmail(email) || !password} onPress={submit} />
      <SocialButtons onPress={() => router.push('/address')} />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  form: { gap: 8, marginBottom: 16 },
  link: { color: Colors.primary },
});
