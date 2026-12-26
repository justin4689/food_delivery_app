import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Colors, Gutter, MaxContentWidth } from '@/constants/theme';

type AuthScreenProps = {
  title: string;
  subtitle: ReactNode;
  illustration?: 'logo' | 'location';
  children: ReactNode;
};

export function AuthScreen({ title, subtitle, illustration = 'logo', children }: AuthScreenProps) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 24 }]}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets>
      <Image
        source={
          illustration === 'logo'
            ? require('@/assets/images/illustrations/logo.png')
            : require('@/assets/images/illustrations/location.png')
        }
        style={styles.illustration}
        contentFit="contain"
      />
      <AppText variant="heading" center>
        {title}
      </AppText>
      <AppText variant="body" center style={styles.subtitle}>
        {subtitle}
      </AppText>
      {children}
    </ScrollView>
  );
}

export function SocialButtons({ onPress }: { onPress: () => void }) {
  return (
    <View style={styles.social}>
      <View style={styles.or}>
        <View style={styles.rule} />
        <AppText variant="body">OR</AppText>
        <View style={styles.rule} />
      </View>
      <Button
        title="Connect with Facebook"
        variant="secondary"
        leading={<Icon name="facebook" />}
        style={[styles.socialButton, styles.facebook]}
        onPress={onPress}
      />
      <Button
        title="Connect with Google"
        variant="secondary"
        leading={<Icon name="google" />}
        style={styles.socialButton}
        onPress={onPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.surface },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Gutter,
  },
  illustration: { width: 177, height: 160, alignSelf: 'center', marginBottom: 44 },
  subtitle: { marginTop: 4, marginBottom: 24 },
  social: { gap: 8, marginTop: 16 },
  or: { flexDirection: 'row', alignItems: 'center', gap: 18, marginBottom: 8 },
  rule: { flex: 1, height: 2, backgroundColor: Colors.line },
  socialButton: { minHeight: 48 },
  facebook: { backgroundColor: Colors.facebook },
});
