import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
  useFonts,
} from '@expo-google-fonts/dm-sans';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { Colors } from '@/constants/theme';
import { OrdersProvider } from '@/store/orders';
import { PreferencesProvider } from '@/store/preferences';
import { SessionProvider, useSession } from '@/store/session';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({ DMSans_400Regular, DMSans_500Medium, DMSans_700Bold });
  const ready = fontsLoaded || !!fontError;

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;

  return (
    <SessionProvider>
      <PreferencesProvider>
        <OrdersProvider>
          <StatusBar style="dark" />
          <RootNavigator />
        </OrdersProvider>
      </PreferencesProvider>
    </SessionProvider>
  );
}

function RootNavigator() {
  const { signedIn, onboarded } = useSession();
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.surface } }}>
      <Stack.Protected guard={signedIn} redirectTo={onboarded ? '(auth)/login' : '(auth)/onboarding'}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="search" options={{ animation: 'fade' }} />
        <Stack.Screen
          name="filter"
          options={{
            presentation: 'transparentModal',
            animation: 'fade',
            contentStyle: { backgroundColor: 'transparent' },
          }}
        />
        <Stack.Screen name="partners" options={{ presentation: 'modal' }} />
        <Stack.Screen name="restaurant/[id]" />
        <Stack.Screen name="dish/[id]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="add-card" options={{ presentation: 'modal' }} />
        <Stack.Screen name="rate/[orderId]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="account" options={{ presentation: 'modal' }} />
        <Stack.Screen name="change-password" options={{ presentation: 'modal' }} />
        <Stack.Screen name="payment-methods" options={{ presentation: 'modal' }} />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn} redirectTo="(tabs)">
        <Stack.Screen name="(auth)/onboarding" />
        <Stack.Screen name="(auth)/login" />
        <Stack.Screen name="(auth)/register" />
        <Stack.Screen name="(auth)/phone" />
        <Stack.Screen name="(auth)/verify-phone" />
        <Stack.Screen name="(auth)/forgot-password" />
        <Stack.Screen name="(auth)/verify-identity" />
        <Stack.Screen name="(auth)/reset-password" />
      </Stack.Protected>
      <Stack.Screen name="address" />
    </Stack>
  );
}
