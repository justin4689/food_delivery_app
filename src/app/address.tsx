import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AuthScreen } from '@/components/auth-screen';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { useSession } from '@/store/session';

/** Last step of the sign-in flow, also opened later to change the delivery address. */
export default function AddressScreen() {
  const { signedIn, signIn, setAddress } = useSession();
  const [draft, setDraft] = useState('');

  const choose = (address: string) => {
    setAddress(address);
    if (signedIn) {
      router.back();
      return;
    }
    signIn();
    router.replace('/');
  };

  return (
    <AuthScreen
      illustration="location"
      title="Find Nearby Restaurants"
      subtitle="Enter your location or allow access to your location to find restaurants near you.">
      <View style={styles.form}>
        {draft ? null : (
          <Button
            testID="address-current"
            title="Use current location"
            variant="secondary"
            onPress={() => choose('1014 Prospect Vall')}
          />
        )}
        <TextField
          icon="pin"
          placeholder="Enter a new address"
          value={draft}
          onChangeText={setDraft}
          onClear={() => setDraft('')}
          autoComplete="street-address"
          returnKeyType="done"
          onSubmitEditing={() => draft.trim() && choose(draft.trim())}
        />
        {draft.trim() ? <Button title="Confirm address" onPress={() => choose(draft.trim())} /> : null}
      </View>
    </AuthScreen>
  );
}

const styles = StyleSheet.create({ form: { gap: 8, marginTop: 16 } });
