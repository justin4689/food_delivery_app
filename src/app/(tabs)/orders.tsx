import { Image } from 'expo-image';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SearchLink } from '@/components/home-header';
import { Dot, VerifiedName } from '@/components/restaurant-card';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { UnderlineTabs } from '@/components/ui/underline-tabs';
import { CardMargin, Colors, Gutter, MaxContentWidth, Radius, TabBarSpace } from '@/constants/theme';
import { courier } from '@/data/courier';
import { getRestaurant } from '@/data/restaurants';
import { useOrders, type Order } from '@/store/orders';
import { useSession } from '@/store/session';
import { formatItems, formatPrice } from '@/utils/format';

const tabs = [
  { id: 'ongoing', label: 'Ongoing' },
  { id: 'history', label: 'History' },
] as const;

type TabId = (typeof tabs)[number]['id'];

const historyPhotos: Record<string, number> = {
  starbucks: require('@/assets/images/brands/starbucks-cup.png'),
  'burger-king': require('@/assets/images/brands/burger-king-sign.png'),
};

export default function OrdersScreen() {
  const insets = useSafeAreaInsets();
  const { orders } = useOrders();
  const ongoing = orders.find((order) => order.status === 'ongoing');
  const history = orders.filter((order) => order.status === 'completed');
  const [chosen, setChosen] = useState<TabId | null>(null);
  const tab = chosen ?? (ongoing ? 'ongoing' : 'history');

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <SearchLink />
        <UnderlineTabs tabs={tabs} value={tab} onChange={setChosen} style={styles.tabs} />
      </View>
      {tab === 'history' ? (
        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          {history.map((order) => (
            <HistoryCard key={order.id} order={order} />
          ))}
        </ScrollView>
      ) : ongoing ? (
        <Tracking order={ongoing} />
      ) : (
        <View style={styles.empty}>
          <AppText variant="title" center>
            No ongoing order
          </AppText>
          <Button title="Browse restaurants" onPress={() => router.navigate('/')} />
        </View>
      )}
    </View>
  );
}

function HistoryCard({ order }: { order: Order }) {
  const { reorder } = useOrders();
  const restaurant = getRestaurant(order.restaurantId);
  if (!restaurant) return null;
  return (
    <Card style={styles.history}>
      <View style={styles.historyHeader}>
        <AppText variant="caption">{order.kind}</AppText>
        <View style={styles.divider} />
        <AppText variant="caption" color={Colors.success} style={styles.flex}>
          Completed
        </AppText>
        <AppText variant="caption">{order.date}</AppText>
      </View>
      <View style={styles.historyBody}>
        <Image source={historyPhotos[restaurant.id] ?? restaurant.tile ?? restaurant.cover} style={styles.photo} />
        <View style={styles.flex}>
          <VerifiedName name={restaurant.name} />
          <AppText variant="caption" numberOfLines={1}>
            {restaurant.address}
          </AppText>
          <View style={styles.inline}>
            <AppText variant="caption" color={Colors.primary}>
              {formatPrice(order.total)}
            </AppText>
            <Dot />
            <AppText variant="caption">{formatItems(order.itemCount)}</AppText>
          </View>
        </View>
      </View>
      <View style={styles.actions}>
        <Button
          testID={`rate-${order.id}`}
          title={order.rated ? 'Rated' : 'Rate'}
          variant="secondary"
          disabled={order.rated}
          onPress={() => router.push({ pathname: '/rate/[orderId]', params: { orderId: order.id } })}
          style={styles.flex}
        />
        <Button
          testID={`reorder-${order.id}`}
          title="Re-Order"
          onPress={() => {
            reorder(order);
            router.push('/checkout');
          }}
          style={styles.flex}
        />
      </View>
    </Card>
  );
}

function Tracking({ order }: { order: Order }) {
  const { address } = useSession();
  const restaurant = getRestaurant(order.restaurantId);
  if (!restaurant) return null;
  // Simulators and tablets have no phone app: nothing to do when the link cannot open.
  const open = (scheme: 'tel' | 'sms') => {
    Linking.openURL(`${scheme}:${courier.phone.replace(/\D/g, '')}`).catch(() => {});
  };

  return (
    <View style={styles.tracking}>
      <View style={styles.mapArea} pointerEvents="none">
        <Image source={require('@/assets/images/map.jpg')} style={styles.map} />
        <Image source={require('@/assets/images/route.svg')} style={styles.route} />
        <View style={styles.start} />
        <Image source={require('@/assets/images/people/courier-marker.png')} style={styles.marker} />
      </View>
      <ScrollView contentContainerStyle={styles.trackingCards} showsVerticalScrollIndicator={false}>
        <View style={styles.panel}>
          <View style={styles.trackingTitle}>
            <Icon name="order-bag" size={48} />
            <View style={styles.flex}>
              <AppText variant="section">Delivery Your Order</AppText>
              <AppText variant="body">Coming within 30 minutes</AppText>
            </View>
          </View>
          <View style={styles.rule} />
          <View style={styles.trackingRow}>
            <View style={styles.flex}>
              <AppText numberOfLines={1}>{order.summary}</AppText>
              <View style={styles.inline}>
                <AppText variant="caption" color={Colors.primary}>
                  {formatPrice(order.total)}
                </AppText>
                <Dot />
                <AppText variant="caption">{formatItems(order.itemCount)}</AppText>
                <Dot />
                <AppText variant="caption">{order.payment}</AppText>
              </View>
            </View>
            <Link href={{ pathname: '/restaurant/[id]', params: { id: restaurant.id } }} asChild>
              <Button title="Detail" />
            </Link>
          </View>
        </View>

        <View style={styles.panel}>
          <View style={styles.stop}>
            <View style={styles.stopIcon}>
              <View style={styles.stopDot} />
            </View>
            <View style={styles.flex}>
              <AppText numberOfLines={1}>
                {restaurant.name} - {restaurant.address}
              </AppText>
              <AppText variant="caption">Restaurant</AppText>
            </View>
          </View>
          <View style={styles.dashes} />
          <View style={styles.stop}>
            <Icon name="pin" color={Colors.primary} />
            <View style={styles.flex}>
              <AppText numberOfLines={1}>You - {address}</AppText>
              <AppText variant="caption">Home</AppText>
            </View>
          </View>
          <View style={[styles.stop, styles.courier]}>
            <Image source={courier.photo} style={styles.courierPhoto} />
            <View style={styles.flex}>
              <AppText>{courier.name}</AppText>
              <AppText variant="caption">Delivery · {courier.phone}</AppText>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel="Call the driver" onPress={() => open('tel')}>
              <Icon name="call" size={40} />
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Message the driver" onPress={() => open('sms')}>
              <Icon name="chat" size={40} />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: Gutter, backgroundColor: Colors.surface },
  tabs: { marginTop: 4 },
  list: {
    padding: CardMargin,
    paddingBottom: CardMargin + TabBarSpace,
    gap: 16,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  empty: { flex: 1, padding: Gutter, gap: 16, justifyContent: 'center' },
  history: { padding: 16 },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  divider: { width: 1, height: 12, backgroundColor: Colors.border },
  historyBody: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 16 },
  // The Starbucks picture is round: its own green fills the corners.
  photo: { width: 80, height: 80, borderRadius: Radius.card, backgroundColor: '#3A7E65' },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 12 },
  tracking: { flex: 1, overflow: 'hidden' },
  // The map picture and the route share the coordinates of the Figma frame.
  mapArea: { position: 'absolute', top: -70, left: 0 },
  map: { position: 'absolute', top: -40, left: -40, width: 560, height: 932 },
  route: { position: 'absolute', top: 110, left: 80, width: 188, height: 101 },
  start: {
    position: 'absolute',
    top: 141,
    left: 73,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.surface,
    backgroundColor: Colors.primary,
  },
  marker: { position: 'absolute', top: 94, left: 224, width: 32, height: 32 },
  trackingCards: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    gap: 16,
    padding: 16,
    paddingTop: 170,
    paddingBottom: 16 + TabBarSpace,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  panel: { padding: 16, borderRadius: 12, borderCurve: 'continuous', backgroundColor: Colors.surface },
  trackingTitle: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  rule: { height: 1, marginVertical: 16, backgroundColor: Colors.border },
  trackingRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stopIcon: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
  stopDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.primary },
  dashes: {
    height: 22,
    marginLeft: 11,
    borderLeftWidth: 1,
    borderStyle: 'dashed',
    borderLeftColor: Colors.icon,
  },
  courier: { gap: 12, marginTop: 20 },
  courierPhoto: { width: 40, height: 40, borderRadius: 20 },
});
