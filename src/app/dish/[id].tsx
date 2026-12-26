import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { SheetScreen } from '@/components/sheet-screen';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Colors, Gutter } from '@/constants/theme';
import { dishPrice, getDish, sizes, type Size } from '@/data/menu';
import { useOrders } from '@/store/orders';
import { formatPrice } from '@/utils/format';

export default function DishScreen() {
  const { id, restaurantId } = useLocalSearchParams<{ id: string; restaurantId: string }>();
  const { addToCart } = useOrders();
  const [size, setSize] = useState<Size>('M');
  const [quantity, setQuantity] = useState(1);

  const dish = getDish(id);
  if (!dish || !restaurantId) {
    return (
      <SheetScreen title="Dish not found">
        <Button title="Close" onPress={() => router.back()} style={styles.close} />
      </SheetScreen>
    );
  }

  const add = () => {
    addToCart(restaurantId, { dishId: dish.id, size, quantity });
    router.back();
    router.push('/checkout');
  };

  return (
    <SheetScreen
      footer={
        <View style={styles.footer}>
          <View>
            <AppText variant="title" center>
              Price
            </AppText>
            <AppText variant="name" color={Colors.primary}>
              {formatPrice(dishPrice(dish, size) * quantity)}
            </AppText>
          </View>
          <Button testID="add-to-order" title="Add to Order" onPress={add} style={styles.add} />
        </View>
      }>
      <View style={styles.texts}>
        <AppText variant="name" center>
          {dish.name}
        </AppText>
        <AppText variant="caption" center style={styles.description}>
          {dish.description}
        </AppText>
      </View>
      <View style={styles.hero}>
        {dish.cutout ? (
          <>
            <Image source={dish.cutout} blurRadius={8} contentFit="contain" style={[styles.side, styles.left]} />
            <Image source={dish.cutout} blurRadius={8} contentFit="contain" style={[styles.side, styles.right]} />
            <Image source={dish.cutout} contentFit="contain" style={styles.cutout} />
          </>
        ) : (
          <Image source={dish.image} style={styles.photo} />
        )}
      </View>
      <View style={styles.sizes}>
        {sizes.map((option) => (
          <Pressable
            key={option}
            testID={`size-${option}`}
            accessibilityRole="radio"
            accessibilityLabel={`Size ${option}`}
            accessibilityState={{ checked: option === size }}
            onPress={() => setSize(option)}
            style={[styles.size, option === size ? styles.sizeActive : null]}>
            <AppText variant="title">{option}</AppText>
          </Pressable>
        ))}
      </View>
      <View style={styles.quantity}>
        <RoundButton label="Remove one" minus disabled={quantity === 1} onPress={() => setQuantity((n) => n - 1)} />
        <AppText variant="title" center style={styles.count}>
          {quantity}
        </AppText>
        <RoundButton label="Add one" onPress={() => setQuantity((n) => n + 1)} />
      </View>
    </SheetScreen>
  );
}

type RoundButtonProps = { label: string; minus?: boolean; disabled?: boolean; onPress: () => void };

function RoundButton({ label, minus, disabled, onPress }: RoundButtonProps) {
  return (
    <Pressable
      hitSlop={6}
      testID={minus ? 'quantity-minus' : 'quantity-plus'}
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={[styles.round, disabled ? styles.disabled : null]}>
      <View style={styles.bar} />
      {minus ? null : <View style={[styles.bar, styles.vertical]} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  close: { margin: Gutter },
  texts: { paddingHorizontal: Gutter, paddingTop: 36 },
  description: { marginTop: 8, maxWidth: 230, alignSelf: 'center' },
  hero: { height: 270, marginTop: 24, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  cutout: { width: 308, height: 243 },
  photo: { width: 230, height: 230, borderRadius: 24 },
  side: { position: 'absolute', width: 250, height: 197 },
  left: { right: '50%', marginRight: 146 },
  right: { left: '50%', marginLeft: 146 },
  sizes: { flexDirection: 'row', justifyContent: 'center', gap: 32, marginTop: 12 },
  size: {
    width: 40,
    height: 40,
    borderRadius: 14,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    boxShadow: '0 7px 30px rgba(31, 27, 17, 0.13)',
  },
  sizeActive: { backgroundColor: Colors.accent },
  quantity: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 48 },
  count: { width: 40 },
  round: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF0B3',
  },
  bar: { position: 'absolute', width: 16, height: 2, borderRadius: 1, backgroundColor: '#FF991F' },
  vertical: { transform: [{ rotate: '90deg' }] },
  disabled: { opacity: 0.4 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  add: { width: 184 },
});
