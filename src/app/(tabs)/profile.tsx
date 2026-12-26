import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, Share, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { Icon, type IconName } from '@/components/ui/icon';
import { CardMargin, Colors, Gutter, MaxContentWidth, TabBarSpace } from '@/constants/theme';
import { useSession } from '@/store/session';

const comingSoon = (feature: string) => Alert.alert(feature, 'Coming soon.');

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, signOut } = useSession();
  const [notifications, setNotifications] = useState(true);
  const [promotions, setPromotions] = useState(false);

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <AppText variant="title" accessibilityRole="header">
          Profile
        </AppText>
        <Icon name="notifications" style={styles.headerIcon} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.identity}>
          <Image source={require('@/assets/images/people/philippe.png')} style={styles.photo} />
          <AppText variant="title">{user.name}</AppText>
        </View>
        <View style={styles.cards}>
          <Card title="General">
            <View style={styles.rows}>
              <Row
                icon="user"
                title="Account information"
                text="Change your Account information"
                onPress={() => router.push('/account')}
              />
              <Row
                icon="lock"
                title="Password"
                text="Change your Password"
                onPress={() => router.push('/change-password')}
              />
              <Row
                icon="card"
                title="Payment Methods"
                text="Add your Credit & Debit cards"
                onPress={() => router.push('/payment-methods')}
              />
              <Row
                icon="pin"
                title="Delivery Locations"
                text="Change your Delivery Locations"
                onPress={() => router.push('/address')}
              />
              <Row
                icon="mention"
                title="Invite your friends"
                text="Get $59 for each invitation!"
                onPress={() => Share.share({ message: 'Join me on Cook!' }).catch(() => {})}
                last
              />
            </View>
          </Card>
          <Card title="Notifications">
            <View style={styles.rows}>
              <Row
                icon="bell"
                title="Notifications"
                text="You will receive daily updates"
                toggle={{ value: notifications, onChange: setNotifications }}
              />
              <Row
                icon="bell"
                title="Promotional Notifications"
                text="Get notified when promotions"
                toggle={{ value: promotions, onChange: setPromotions }}
                last
              />
            </View>
          </Card>
          <Card title="More">
            <View style={styles.rows}>
              <Row icon="star" title="Rate Us" text="Tell us what you think" onPress={() => comingSoon('Rate Us')} />
              <Row icon="book" title="FAQ" text="Frequently Asked Questions" onPress={() => comingSoon('FAQ')} last />
            </View>
          </Card>
          <Card>
            <View style={styles.rows}>
              <Row icon="logout" title="Log Out" onPress={signOut} last />
            </View>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
}

type RowProps = {
  icon: IconName;
  title: string;
  text?: string;
  last?: boolean;
  onPress?: () => void;
  toggle?: { value: boolean; onChange: (value: boolean) => void };
};

function Row({ icon, title, text, last, onPress, toggle }: RowProps) {
  return (
    <Pressable
      testID={`row-${title}`}
      disabled={!onPress}
      accessible={!toggle}
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={[styles.row, last ? null : styles.separator]}>
      <Icon name={icon} />
      <View style={styles.flex}>
        <AppText>{title}</AppText>
        {text ? <AppText variant="caption">{text}</AppText> : null}
      </View>
      {toggle ? (
        <Switch
          accessibilityLabel={title}
          value={toggle.value}
          onValueChange={toggle.onChange}
          trackColor={{ true: Colors.primary, false: Colors.icon }}
          thumbColor={Colors.surface}
        />
      ) : (
        <Icon name="chevron-right" />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: Colors.background },
  header: {
    alignItems: 'center',
    paddingBottom: 16,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  headerIcon: { position: 'absolute', right: Gutter, bottom: 15 },
  identity: { alignItems: 'center', gap: 10, paddingVertical: 24, backgroundColor: Colors.surface },
  photo: { width: 80, height: 80, borderRadius: 40 },
  cards: {
    gap: 16,
    padding: CardMargin,
    paddingTop: 32,
    paddingBottom: CardMargin + TabBarSpace,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  rows: { paddingHorizontal: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 12, paddingRight: 8, paddingVertical: 20 },
  separator: { borderBottomWidth: 1, borderBottomColor: Colors.line },
});
