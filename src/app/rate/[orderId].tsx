import { Image, type ImageProps } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { VerifiedName } from '@/components/restaurant-card';
import { SheetScreen } from '@/components/sheet-screen';
import { Stars } from '@/components/stars';
import { SuccessDialog } from '@/components/success-dialog';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Colors, Fonts, Gutter, Radius } from '@/constants/theme';
import { courier } from '@/data/courier';
import { getRestaurant } from '@/data/restaurants';
import { useOrders } from '@/store/orders';

const driverTags = ['Good Service', 'On Time', 'Clean', 'Careful', 'Work Hard', 'Polite'];
const shopTags = ['Clean', 'Good package', 'Fair price', 'Good food'];
const moods = ['', 'Very bad', 'Bad', 'Average', 'Good', 'Excellent'];

type Rating = { stars: number; tags: string[]; comment: string };
const emptyRating: Rating = { stars: 5, tags: [], comment: '' };

export default function RateScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const { orders, markRated } = useOrders();
  const [step, setStep] = useState<'driver' | 'shop'>('driver');
  const [driver, setDriver] = useState(emptyRating);
  const [shop, setShop] = useState(emptyRating);
  const [sent, setSent] = useState(false);

  const order = orders.find((item) => item.id === orderId);
  const restaurant = order ? getRestaurant(order.restaurantId) : undefined;
  if (!order || !restaurant) {
    return (
      <SheetScreen title="Order not found">
        <Button title="Close" onPress={() => router.back()} style={styles.close} />
      </SheetScreen>
    );
  }

  const finish = () => {
    setSent(false);
    markRated(order.id);
    router.back();
  };

  return (
    <SheetScreen
      title={step === 'driver' ? 'Rate Driver' : 'Rate Restaurant'}
      footer={
        step === 'driver' ? (
          <Button testID="rate-next" title="Next" onPress={() => setStep('shop')} />
        ) : (
          <View style={styles.actions}>
            <Button title="Previous" variant="secondary" onPress={() => setStep('driver')} style={styles.flex} />
            <Button testID="rate-submit" title="Submit" onPress={() => setSent(true)} style={styles.flex} />
          </View>
        )
      }>
      {step === 'driver' ? (
        <RatingForm
          key="driver"
          photo={courier.photo}
          name={<AppText variant="title">{courier.name}</AppText>}
          tags={driverTags}
          rating={driver}
          onChange={setDriver}
        />
      ) : (
        <RatingForm
          key="shop"
          photo={
            restaurant.id === 'starbucks'
              ? require('@/assets/images/brands/starbucks-cup.png')
              : (restaurant.tile ?? restaurant.cover)
          }
          name={<VerifiedName name={restaurant.name} />}
          tags={shopTags}
          rating={shop}
          onChange={setShop}
        />
      )}
      <SuccessDialog
        visible={sent}
        title="Feedback sent"
        message="Thanks for your feedback on our service."
        action="OK"
        onAction={finish}
      />
    </SheetScreen>
  );
}

type RatingFormProps = {
  photo: ImageProps['source'];
  name: React.ReactNode;
  tags: string[];
  rating: Rating;
  onChange: (rating: Rating) => void;
};

function RatingForm({ photo, name, tags, rating, onChange }: RatingFormProps) {
  const toggle = (tag: string) =>
    onChange({
      ...rating,
      tags: rating.tags.includes(tag) ? rating.tags.filter((item) => item !== tag) : [...rating.tags, tag],
    });

  return (
    <>
      <View style={styles.identity}>
        <Image source={photo} style={styles.photo} />
        {name}
        <Stars value={rating.stars} size={25} onChange={(stars) => onChange({ ...rating, stars })} />
        <AppText variant="caption">{moods[rating.stars]}</AppText>
      </View>
      <View style={styles.tags}>
        {tags.map((tag) => {
          const selected = rating.tags.includes(tag);
          return (
            <Pressable
              key={tag}
              accessibilityRole="checkbox"
              accessibilityLabel={tag}
              accessibilityState={{ checked: selected }}
              onPress={() => toggle(tag)}
              style={[styles.tag, selected ? styles.tagActive : null]}>
              <AppText color={selected ? Colors.surface : Colors.ink}>{tag}</AppText>
            </Pressable>
          );
        })}
      </View>
      <TextInput
        multiline
        value={rating.comment}
        onChangeText={(comment) => onChange({ ...rating, comment })}
        placeholder="Do you have something to share with Cook? Leave a review now! Your rating and comments will be displayed anonymously."
        placeholderTextColor={Colors.muted}
        selectionColor={Colors.primary}
        accessibilityLabel="Your comment"
        style={styles.comment}
      />
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  close: { margin: Gutter },
  actions: { flexDirection: 'row', gap: 15 },
  identity: {
    alignItems: 'center',
    gap: 10,
    paddingTop: 32,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  photo: { width: 80, height: 80, borderRadius: 40 },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: Gutter,
    paddingVertical: 32,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  tag: {
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderCurve: 'continuous',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  tagActive: { backgroundColor: Colors.primary },
  comment: {
    minHeight: 128,
    marginTop: 32,
    marginHorizontal: Gutter,
    padding: 24,
    paddingTop: 24,
    textAlignVertical: 'top',
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.ink,
  },
});
