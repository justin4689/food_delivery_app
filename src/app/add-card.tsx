import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { SheetScreen } from '@/components/sheet-screen';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { Gutter } from '@/constants/theme';
import { usePreferences, type CardBrand } from '@/store/preferences';

const digitsOnly = (text: string, length: number) => text.replace(/\D/g, '').slice(0, length);
const formatNumber = (digits: string) => digits.match(/.{1,4}/g)?.join(' - ') ?? '';
const formatExpiry = (digits: string) => (digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits);

/** Demo form: the number stays in this screen, only its last digits are saved. */
export default function AddCardScreen() {
  const { brand } = useLocalSearchParams<{ brand?: CardBrand }>();
  const { addCard } = usePreferences();
  const [number, setNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  const month = Number(expiry.slice(0, 2));
  const complete = number.length === 16 && expiry.length === 4 && month >= 1 && month <= 12 && cvc.length === 3;

  const submit = () => {
    addCard({ brand: brand ?? (number.startsWith('4') ? 'visa' : 'mastercard'), last4: number.slice(-4) });
    router.back();
  };

  return (
    <SheetScreen title="Add your payment methods">
      <View style={styles.form}>
        <TextField
          testID="card-number"
          icon="card"
          placeholder="Card number"
          value={formatNumber(number)}
          onChangeText={(text) => setNumber(digitsOnly(text, 16))}
          valid={number.length === 16}
          keyboardType="number-pad"
        />
        <View style={styles.row}>
          <View style={styles.flex}>
            <TextField
              testID="card-expiry"
              placeholder="MM/YY"
              value={formatExpiry(expiry)}
              onChangeText={(text) => setExpiry(digitsOnly(text, 4))}
              keyboardType="number-pad"
            />
          </View>
          <View style={styles.flex}>
            <TextField
              testID="card-cvc"
              placeholder="CVC"
              value={cvc}
              onChangeText={(text) => setCvc(digitsOnly(text, 3))}
              keyboardType="number-pad"
            />
          </View>
        </View>
        <AppText variant="caption" center>
          Demo app: do not enter a real card.
        </AppText>
        <Button testID="card-submit" title="Add Card" disabled={!complete} onPress={submit} />
      </View>
    </SheetScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  form: { gap: 16, paddingHorizontal: Gutter, paddingTop: 24 },
  row: { flexDirection: 'row', gap: 15 },
});
