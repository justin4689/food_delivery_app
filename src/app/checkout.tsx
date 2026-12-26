import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SuccessDialog } from '@/components/success-dialog';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { CardMargin, Colors, Gutter, MaxContentWidth, Radius } from '@/constants/theme';
import { getDish } from '@/data/menu';
import { getRestaurant } from '@/data/restaurants';
import { linePrice, useOrders, type CartLine } from '@/store/orders';
import { usePreferences } from '@/store/preferences';
import { useSession } from '@/store/session';
import { formatDistance, formatItems, formatPrice } from '@/utils/format';

type Payment = 'Paypal' | 'Cash' | 'Credit Card';

export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const { address, user } = useSession();
  const { cards, defaultCardId } = usePreferences();
  const cart = useOrders();
  const [payment, setPayment] = useState<Payment>('Paypal');
  const [confirmed, setConfirmed] = useState(false);

  const restaurant = cart.restaurantId ? getRestaurant(cart.restaurantId) : undefined;
  const card = cards.find((item) => item.id === defaultCardId);

  const submit = () => {
    cart.placeOrder(payment);
    setConfirmed(true);
  };

  const keepBrowsing = () => {
    setConfirmed(false);
    cart.clearCart();
    router.dismissTo('/');
  };

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Pressable
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={() => router.back()}
          style={styles.back}>
          <Icon name="chevron-left" />
        </Pressable>
        <AppText variant="title" accessibilityRole="header">
          Confirm Order
        </AppText>
      </View>

      {!restaurant || cart.lines.length === 0 ? (
        <View style={styles.empty}>
          <AppText variant="title" center>
            Your order is empty
          </AppText>
          <Button title="Browse restaurants" onPress={() => router.dismissTo('/')} />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.cards}>
            <Card title="Delivery to">
              <View style={styles.delivery}>
                <View>
                  <Image source={require('@/assets/images/map-thumb.png')} style={styles.map} />
                  <Icon name="pin" size={48} color={Colors.successBright} style={styles.mapPin} />
                </View>
                <View style={styles.flex}>
                  <AppText variant="caption" color={Colors.ink}>
                    {user.phone}
                  </AppText>
                  <AppText variant="caption" color={Colors.ink} numberOfLines={2}>
                    {address}
                  </AppText>
                  <View style={styles.distance}>
                    <Icon name="pin" />
                    <AppText variant="caption">{formatDistance(restaurant.distanceKm)}</AppText>
                  </View>
                </View>
              </View>
            </Card>

            <Card>
              <AppText variant="section" style={styles.restaurant}>
                {restaurant.name}
              </AppText>
              <View style={styles.lines}>
                {cart.lines.map((line, index) => (
                  <Line
                    key={`${line.dishId}-${line.size}`}
                    line={line}
                    separated={index > 0}
                    onChange={(delta) => cart.changeQuantity(line, delta)}
                  />
                ))}
              </View>
              <View style={styles.totals}>
                <Total label={`Subtotal (${formatItems(cart.itemCount)})`} value={formatPrice(cart.subtotal)} />
                <Total label="Delivery" value={formatPrice(cart.deliveryFee)} />
                <Total label="Voucher" value={cart.voucher ? `- ${formatPrice(cart.discount)}` : '-'} />
                <View style={styles.total}>
                  <AppText variant="title">Total</AppText>
                  <AppText variant="title" color={Colors.primary}>
                    {formatPrice(cart.total)}
                  </AppText>
                </View>
              </View>
            </Card>

            <Card>
              <View style={styles.voucher}>
                <Icon name="percent" />
                <AppText style={styles.flex}>{cart.voucher ? 'Total Dish · $15.00' : 'Add Voucher'}</AppText>
                <Pressable
                  testID="voucher"
                  hitSlop={10}
                  accessibilityRole="button"
                  accessibilityLabel={cart.voucher ? 'Remove voucher' : 'Add voucher'}
                  onPress={() => cart.setVoucher(!cart.voucher)}
                  style={styles.voucherButton}>
                  <AppText variant="caption" color={Colors.primary}>
                    {cart.voucher ? 'Remove' : 'Add'}
                  </AppText>
                </Pressable>
              </View>
            </Card>
          </View>

          <View style={[styles.payment, { paddingBottom: insets.bottom + 24 }]}>
            <View style={styles.methods}>
              <PaymentTile
                label="Paypal"
                icon="paypal"
                amount={cart.total}
                selected={payment === 'Paypal'}
                onPress={() => setPayment('Paypal')}
              />
              <PaymentTile
                label="Cash"
                icon="cash"
                amount={cart.total}
                selected={payment === 'Cash'}
                onPress={() => setPayment('Cash')}
              />
            </View>
            <Pressable
              testID="pay-by-card"
              accessibilityRole={card ? 'radio' : 'button'}
              accessibilityState={{ checked: payment === 'Credit Card' }}
              onPress={() => (card ? setPayment('Credit Card') : router.push('/add-card'))}
              style={[styles.card, payment === 'Credit Card' ? styles.selected : null]}>
              <Icon name="card" color={payment === 'Credit Card' ? Colors.primary : Colors.icon} />
              <AppText color={payment === 'Credit Card' ? Colors.primary : Colors.ink} style={styles.flex}>
                {card ? `Credit Card •••• ${card.last4}` : 'Add a credit card'}
              </AppText>
              <Icon name="chevron-right" />
            </Pressable>
            <Button testID="submit-order" title="Submit" onPress={submit} />
          </View>
        </ScrollView>
      )}

      <SuccessDialog
        visible={confirmed}
        title="You ordered successfully"
        message="Your order is confirmed and will be delivered within 30 minutes. Enjoy your food!"
        action="KEEP BROWSING"
        onAction={keepBrowsing}
      />
    </View>
  );
}

type LineProps = { line: CartLine; separated: boolean; onChange: (delta: number) => void };

function Line({ line, separated, onChange }: LineProps) {
  const dish = getDish(line.dishId);
  if (!dish) return null;
  return (
    <View style={[styles.line, separated ? styles.separated : null]}>
      <Image source={dish.cutout ?? dish.image} contentFit="contain" style={styles.lineImage} />
      <View style={styles.flex}>
        <AppText variant="title" numberOfLines={1}>
          {dish.name}
        </AppText>
        <View style={styles.lineInfos}>
          <View style={styles.stepper}>
            <Pressable
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={`Remove one ${dish.name}`}
              onPress={() => onChange(-1)}>
              <Icon name="minus-circle" />
            </Pressable>
            <AppText variant="caption" color={Colors.ink} center style={styles.quantity}>
              {line.quantity}
            </AppText>
            <Pressable
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={`Add one ${dish.name}`}
              onPress={() => onChange(1)}>
              <Icon name="plus-circle" />
            </Pressable>
          </View>
          <AppText variant="caption" color={Colors.primary}>
            {formatPrice(linePrice(line))}
          </AppText>
          <AppText variant="caption">Size {line.size}</AppText>
        </View>
      </View>
    </View>
  );
}

function Total({ label, value }: { label: string; value: string }) {
  return (
    <View style={[styles.total, styles.totalSeparator]}>
      <AppText>{label}</AppText>
      <AppText>{value}</AppText>
    </View>
  );
}

type PaymentTileProps = {
  label: string;
  icon: 'paypal' | 'cash';
  amount: number;
  selected: boolean;
  onPress: () => void;
};

function PaymentTile({ label, icon, amount, selected, onPress }: PaymentTileProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[styles.method, selected ? styles.selected : null]}>
      <Icon name={icon} />
      <View style={styles.flex}>
        <AppText color={selected ? Colors.primary : Colors.ink} numberOfLines={1}>
          {formatPrice(amount)}
        </AppText>
        <AppText variant="caption" color={selected ? Colors.primary : Colors.muted}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'flex-end', gap: 0, paddingBottom: 16 },
  back: { position: 'absolute', left: Gutter, bottom: 15 },
  empty: { flex: 1, padding: Gutter, gap: 16, justifyContent: 'center' },
  cards: { padding: CardMargin, gap: 16, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' },
  delivery: { flexDirection: 'row', gap: 12, padding: 20 },
  map: { width: 80, height: 80, borderRadius: Radius.card },
  mapPin: { position: 'absolute', top: 14, left: 16 },
  distance: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  restaurant: { paddingHorizontal: 20, paddingTop: 20 },
  lines: { paddingHorizontal: 20 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 20 },
  separated: { borderTopWidth: 1, borderTopColor: Colors.line },
  lineImage: { width: 72, height: 60, borderRadius: 12 },
  lineInfos: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 },
  stepper: {
    height: 32,
    paddingHorizontal: 4,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: Colors.background,
  },
  quantity: { minWidth: 32 },
  totals: { paddingHorizontal: 20, borderTopWidth: 1, borderTopColor: Colors.line },
  total: { height: 53, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  totalSeparator: { borderBottomWidth: 1, borderBottomColor: Colors.line },
  voucher: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 20 },
  voucherButton: {
    minWidth: 84,
    height: 24,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.peach,
  },
  payment: {
    gap: 16,
    paddingHorizontal: Gutter,
    paddingTop: 32,
    backgroundColor: Colors.surface,
  },
  methods: { flexDirection: 'row', gap: 15 },
  method: {
    flex: 1,
    height: 72,
    paddingHorizontal: 16,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
  selected: { backgroundColor: '#FFF7F5' },
  card: {
    height: 48,
    paddingHorizontal: 16,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
});
