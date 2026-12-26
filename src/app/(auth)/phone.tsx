import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { AuthScreen } from '@/components/auth-screen';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { useSession } from '@/store/session';

export default function PhoneScreen() {
  const { updateUser } = useSession();
  const [phone, setPhone] = useState('');
  const valid = phone.replace(/\D/g, '').length >= 10;

  const submit = () => {
    updateUser({ phone: `(+1) ${phone.trim()}` });
    router.push({ pathname: '/verify-phone', params: { phone: `+1${phone.replace(/\D/g, '')}` } });
  };

  return (
    <AuthScreen title="Get started with Cook" subtitle="Enter your phone number">
      <View style={styles.box}>
        <AppText color={Colors.placeholder}>Phone Number</AppText>
        <View style={styles.row}>
          <Image source={require('@/assets/images/flag-us.png')} style={styles.flag} />
          <AppText variant="title">+1</AppText>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="202 555 0132"
            placeholderTextColor={Colors.placeholder}
            selectionColor={Colors.primary}
            keyboardType="phone-pad"
            autoComplete="tel-national"
            accessibilityLabel="Phone number"
            style={styles.input}
          />
          <Icon name="check-circle" color={valid ? Colors.successBright : Colors.icon} />
        </View>
      </View>
      <Button title="Next" disabled={!valid} onPress={submit} />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: 16,
    paddingTop: 12,
    gap: 8,
    marginBottom: 24,
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  flag: { width: 24, height: 24 },
  input: { flex: 1, height: 28, paddingVertical: 0, fontFamily: Fonts.medium, fontSize: 16, color: Colors.ink },
});
