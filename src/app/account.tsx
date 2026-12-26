import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { LabeledField } from '@/components/labeled-field';
import { SheetScreen } from '@/components/sheet-screen';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { Gutter } from '@/constants/theme';
import { useSession } from '@/store/session';
import { isEmail } from '@/utils/validation';

export default function AccountScreen() {
  const { user, updateUser } = useSession();
  const [draft, setDraft] = useState(user);
  const valid = draft.name.trim() !== '' && isEmail(draft.email) && draft.phone.trim() !== '';

  const save = () => {
    updateUser({ name: draft.name.trim(), email: draft.email.trim(), phone: draft.phone.trim() });
    router.back();
  };

  return (
    <SheetScreen
      title="Account information"
      footer={<Button testID="account-save" title="Change settings" disabled={!valid} onPress={save} />}>
      <View style={styles.form}>
        <LabeledField label="Full Name">
          <TextField
            testID="account-name"
            accessibilityLabel="Full Name"
            value={draft.name}
            onChangeText={(name) => setDraft({ ...draft, name })}
            autoComplete="name"
          />
        </LabeledField>
        <LabeledField label="Email Address">
          <TextField
            accessibilityLabel="Email Address"
            value={draft.email}
            onChangeText={(email) => setDraft({ ...draft, email })}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
          />
        </LabeledField>
        <LabeledField label="Phone Number" last>
          <TextField
            accessibilityLabel="Phone Number"
            value={draft.phone}
            onChangeText={(phone) => setDraft({ ...draft, phone })}
            keyboardType="phone-pad"
            autoComplete="tel"
          />
        </LabeledField>
      </View>
    </SheetScreen>
  );
}

const styles = StyleSheet.create({ form: { paddingHorizontal: Gutter } });
