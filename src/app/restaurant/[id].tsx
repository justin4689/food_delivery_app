import { Image } from 'expo-image';
import { Link, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DishRow } from '@/components/dish-row';
import { Dot, RatingBadge, StatusLine, VerifiedName } from '@/components/restaurant-card';
import { ReviewItem } from '@/components/review-item';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { UnderlineTabs } from '@/components/ui/underline-tabs';
import { Colors, Gutter, MaxContentWidth, Radius } from '@/constants/theme';
import { dishes, menuSections } from '@/data/menu';
import { getRestaurant } from '@/data/restaurants';
import { reviews } from '@/data/reviews';
import { useOrders } from '@/store/orders';
import { usePreferences } from '@/store/preferences';
import { formatItems, formatPrice, formatShipping } from '@/utils/format';

const tabs = [
  { id: 'delivery', label: 'Delivery' },
  { id: 'review', label: 'Review' },
] as const;

const popular = dishes.filter((dish) => dish.section === 'popular');

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { favorites, toggleFavorite } = usePreferences();
  const { restaurantId, itemCount, subtotal } = useOrders();
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('delivery');
  const [takeAway, setTakeAway] = useState(false);

  const restaurant = getRestaurant(id);
  if (!restaurant) {
    return (
      <View style={styles.missing}>
        <AppText variant="title">Restaurant not found</AppText>
        <Button title="Back to home" onPress={() => router.dismissTo('/')} />
      </View>
    );
  }

  const favorite = favorites.includes(restaurant.id);
  const hasCart = restaurantId === restaurant.id && itemCount > 0;

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + (hasCart ? 90 : 24) }}>
        <Image
          source={restaurant.id === 'burger-king' ? require('@/assets/images/brands/burger-king-cover.png') : restaurant.cover}
          contentFit={restaurant.coverColor ? 'contain' : 'cover'}
          style={[styles.cover, { backgroundColor: restaurant.coverColor }]}
        />
        <View style={styles.sheet}>
          <View style={styles.grabber} />
          <View style={styles.gutter}>
            <View style={styles.titleRow}>
              <View style={styles.flex}>
                <VerifiedName name={restaurant.name} />
              </View>
              <Pressable
                hitSlop={8}
                accessibilityRole="switch"
                accessibilityLabel="Take away"
                accessibilityState={{ checked: takeAway }}
                onPress={() => setTakeAway((value) => !value)}
                style={[styles.takeAway, takeAway ? styles.takeAwayActive : null]}>
                <AppText variant="caption" color={takeAway ? Colors.surface : Colors.primary}>
                  Take Away
                </AppText>
              </Pressable>
              <Pressable
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={`Favorite ${restaurant.name}`}
                accessibilityState={{ selected: favorite }}
                onPress={() => toggleFavorite(restaurant.id)}>
                <Icon name="heart" color={favorite ? Colors.primary : Colors.icon} />
              </Pressable>
            </View>
            <StatusLine open={restaurant.open} details={[restaurant.address]} />
            <View style={styles.rule} />
            <View style={styles.infos}>
              <RatingBadge rating={restaurant.rating} />
              <Dot />
              <Icon name="clock" />
              <AppText variant="caption" color={Colors.ink}>
                {restaurant.minutes} Mins
              </AppText>
              <Dot />
              <Icon name="dollar" />
              <AppText variant="caption" color={Colors.ink}>
                {takeAway ? 'Pick up' : formatShipping(restaurant.deliveryFee)}
              </AppText>
            </View>
            <View style={styles.promo}>
              <Icon name="percent" />
              <AppText variant="body" color={Colors.ink} numberOfLines={1}>
                Save $15.00 with code Total Dish
              </AppText>
            </View>
          </View>

          <UnderlineTabs tabs={tabs} value={tab} onChange={setTab} style={styles.tabs} />

          {tab === 'delivery' ? (
            <>
              <AppText variant="section" style={styles.sectionTitle}>
                Popular Items
              </AppText>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.popular}>
                {popular.map((dish) => (
                  <Link
                    key={dish.id}
                    href={{ pathname: '/dish/[id]', params: { id: dish.id, restaurantId: restaurant.id } }}
                    asChild>
                    <Pressable
                      testID={`popular-${dish.id}`}
                      accessibilityRole="button"
                      accessibilityLabel={`${dish.name}, ${formatPrice(dish.price)}`}
                      style={styles.popularItem}>
                      <Image source={dish.image} style={styles.popularImage} />
                      <AppText variant="title" numberOfLines={2}>
                        {dish.name}
                      </AppText>
                      <View style={styles.price}>
                        <AppText variant="caption" color={Colors.success}>
                          {formatPrice(dish.price)}
                        </AppText>
                        <Dot />
                        <AppText variant="caption">{dish.kind}</AppText>
                      </View>
                    </Pressable>
                  </Link>
                ))}
              </ScrollView>
              {menuSections.map((section) => {
                const items = dishes.filter((dish) => dish.section === section.id);
                return (
                  <View key={section.id} style={styles.section}>
                    <AppText variant="section">{section.title}</AppText>
                    {items.map((dish, index) => (
                      <DishRow
                        key={dish.id}
                        dish={dish}
                        restaurantId={restaurant.id}
                        last={index === items.length - 1}
                      />
                    ))}
                  </View>
                );
              })}
            </>
          ) : (
            <View style={styles.reviews}>
              {reviews.map((review) => (
                <ReviewItem key={review.id} review={review} />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <Pressable
        testID="restaurant-back"
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Back"
        onPress={() => router.back()}
        style={[styles.back, { top: insets.top + 4 }]}>
        <Icon name="chevron-left" color={Colors.ink} />
      </Pressable>

      {hasCart ? (
        <View style={[styles.cartBar, { bottom: insets.bottom + 12 }]}>
          <Button
            testID="view-order"
            title={`View order · ${formatItems(itemCount)} · ${formatPrice(subtotal)}`}
            onPress={() => router.push('/checkout')}
            style={styles.cartButton}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: Colors.surface },
  missing: { flex: 1, padding: Gutter, gap: 16, justifyContent: 'center', backgroundColor: Colors.surface },
  cover: { width: '100%', height: 230 },
  sheet: {
    marginTop: -Radius.sheet,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    borderTopLeftRadius: Radius.sheet,
    borderTopRightRadius: Radius.sheet,
    borderCurve: 'continuous',
    backgroundColor: Colors.surface,
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    marginTop: 16,
    marginBottom: 18,
    borderRadius: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  gutter: { paddingHorizontal: Gutter },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  takeAway: {
    height: 24,
    paddingHorizontal: 16,
    borderRadius: 10,
    justifyContent: 'center',
    backgroundColor: Colors.peach,
  },
  takeAwayActive: { backgroundColor: Colors.primary },
  rule: { height: 1, marginTop: 16, marginBottom: 16, backgroundColor: Colors.line },
  infos: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  promo: {
    height: 44,
    marginTop: 24,
    marginBottom: 24,
    paddingHorizontal: 12,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
  tabs: { paddingHorizontal: Gutter, borderTopWidth: 1, borderTopColor: Colors.line },
  sectionTitle: { marginTop: 32, marginBottom: 16, marginHorizontal: Gutter },
  popular: { gap: 8, paddingHorizontal: Gutter, paddingBottom: 20 },
  popularItem: { width: 145 },
  popularImage: { width: 145, height: 146, marginBottom: 8, borderRadius: Radius.card },
  price: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  section: { paddingHorizontal: Gutter, paddingTop: 20, borderTopWidth: 1, borderTopColor: Colors.line },
  reviews: { paddingHorizontal: Gutter, paddingTop: 16 },
  back: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
  },
  cartBar: { position: 'absolute', left: 0, right: 0, alignItems: 'center', paddingHorizontal: Gutter },
  cartButton: {
    width: '100%',
    maxWidth: MaxContentWidth,
    minHeight: 50,
    boxShadow: '0 7px 30px rgba(31, 27, 17, 0.2)',
  },
});
