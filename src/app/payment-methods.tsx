import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { SheetScreen } from '@/components/sheet-screen';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Colors, Gutter, Radius } from '@/constants/theme';
import { usePreferences, type CardBrand } from '@/store/preferences';

const brands: Record<CardBrand, { name: string; logo: number }> = {
  visa: { name: 'Visa', logo: require('@/assets/images/payment/visa.png') },
  mastercard: { name: 'MasterCard', logo: require('@/assets/images/payment/mastercard.png') },
};

export default function PaymentMethodsScreen() {
  const { cards, defaultCardId, setDefaultCard } = usePreferences();
  const [choosing, setChoosing] = useState(false);

  const add = (brand: CardBrand) => {
    setChoosing(false);
    router.push({ pathname: '/add-card', params: { brand } });
  };

  return (
    <SheetScreen
      title="Payment Methods"
      footer={
        choosing ? (
          <View style={styles.chooser}>
            <MethodRow
              title="Visa"
              text="Enter information on the card"
              logo={brands.visa.logo}
              light
              onPress={() => add('visa')}
            />
            <MethodRow
              title="MasterCard"
              text="Enter information on the card"
              logo={brands.mastercard.logo}
              light
              onPress={() => add('mastercard')}
            />
          </View>
        ) : cards.length > 0 ? (
          <Button testID="add-cards" title="Add Cards" onPress={() => setChoosing(true)} />
        ) : null
      }>
      {cards.length === 0 ? (
        <View style={styles.empty}>
          <Image source={require('@/assets/images/illustrations/no-card.png')} style={styles.illustration} />
          <AppText variant="heading" center>
            Don’t have any card
          </AppText>
          <AppText variant="body" center>
            It looks like you don’t have a credit or debit card yet. Please add your cards.
          </AppText>
          {choosing ? null : (
            <Button testID="add-cards" title="Add Cards" onPress={() => setChoosing(true)} style={styles.add} />
          )}
        </View>
      ) : (
        <View style={styles.list}>
          <AppText variant="section" style={styles.listTitle}>
            Credit Cards
          </AppText>
          {cards.map((card) => (
            <MethodRow
              key={card.id}
              title={`${brands[card.brand].name} •••• ${card.last4}`}
              text={card.id === defaultCardId ? 'Default Payment' : 'Not Default'}
              logo={brands[card.brand].logo}
              onPress={() => setDefaultCard(card.id)}
            />
          ))}
        </View>
      )}
    </SheetScreen>
  );
}

type MethodRowProps = { title: string; text: string; logo: number; light?: boolean; onPress: () => void };

function MethodRow({ title, text, logo, light, onPress }: MethodRowProps) {
  return (
    <Pressable
      testID={`method-${title}`}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${text}`}
      onPress={onPress}
      style={[styles.method, light ? styles.light : null]}>
      <Image source={logo} style={styles.logo} />
      <View style={styles.flex}>
        <AppText>{title}</AppText>
        <AppText variant="caption">{text}</AppText>
      </View>
      <Icon name="chevron-right" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  empty: { alignItems: 'center', gap: 4, paddingHorizontal: Gutter, paddingTop: 40 },
  illustration: { width: 80, height: 70, marginBottom: 48 },
  add: { alignSelf: 'stretch', marginTop: 36 },
  list: { gap: 16, paddingHorizontal: Gutter, paddingTop: 32 },
  listTitle: { paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: Colors.line },
  method: {
    height: 65,
    paddingHorizontal: 12,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
  light: { backgroundColor: Colors.surface },
  logo: { width: 32, height: 32 },
  chooser: {
    gap: 8,
    marginHorizontal: -Gutter,
    marginBottom: -200,
    paddingHorizontal: Gutter,
    paddingTop: 32,
    paddingBottom: 220,
    borderTopLeftRadius: Radius.sheet,
    borderTopRightRadius: Radius.sheet,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
});
