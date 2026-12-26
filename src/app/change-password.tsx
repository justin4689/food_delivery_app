import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { LabeledField } from '@/components/labeled-field';
import { SheetScreen } from '@/components/sheet-screen';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { Gutter } from '@/constants/theme';
import { isStrongPassword } from '@/utils/validation';

export default function ChangePasswordScreen() {
  const [current, setCurrent] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const valid = current !== '' && isStrongPassword(password) && password === confirmation;

  return (
    <SheetScreen
      title="Change Password"
      footer={<Button title="Change settings" disabled={!valid} onPress={() => router.back()} />}>
      <View style={styles.form}>
        <LabeledField label="Password">
          <TextField
            accessibilityLabel="Password"
            value={current}
            onChangeText={setCurrent}
            secureTextEntry
            autoComplete="current-password"
          />
        </LabeledField>
        <LabeledField label="New Password">
          <TextField
            accessibilityLabel="New Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="new-password"
          />
        </LabeledField>
        <LabeledField label="Confirm Password" last>
          <TextField
            accessibilityLabel="Confirm Password"
            value={confirmation}
            onChangeText={setConfirmation}
            secureTextEntry
            autoComplete="new-password"
          />
        </LabeledField>
        <AppText variant="caption">At least 8 characters, with uppercase and lowercase letters.</AppText>
      </View>
    </SheetScreen>
  );
}

const styles = StyleSheet.create({ form: { paddingHorizontal: Gutter } });
