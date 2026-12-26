import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Colors, Gutter } from '@/constants/theme';
import { useSession } from '@/store/session';

const slides = [
  {
    title: 'Diverse & sparkling food.',
    text: 'We use the best local ingredients to create fresh and delicious food and drinks.',
    image: require('@/assets/images/illustrations/onboarding-food.png'),
  },
  {
    title: 'Free shipping on all orders',
    text: 'Free shipping on the primary order whilst the usage of CaPay fee method.',
    image: require('@/assets/images/illustrations/onboarding-delivery.png'),
  },
  {
    title: '+24K Restaurants',
    text: 'Easily find your favorite food and have it delivered in record time.',
    image: require('@/assets/images/illustrations/onboarding-restaurants.png'),
  },
];

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { finishOnboarding } = useSession();
  const list = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < slides.length - 1) {
      list.current?.scrollToIndex({ index: index + 1 });
      setIndex(index + 1);
      return;
    }
    finishOnboarding();
    router.replace('/login');
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top, paddingBottom: insets.bottom + 46 }]}>
      <FlatList
        ref={list}
        data={slides}
        extraData={width}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(slide) => slide.title}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        onMomentumScrollEnd={(event) => setIndex(Math.round(event.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.imageBox}>
              <Image source={item.image} style={styles.image} contentFit="contain" />
            </View>
            <AppText variant="heading" center numberOfLines={1} adjustsFontSizeToFit>
              {item.title}
            </AppText>
            <AppText variant="body" center style={styles.text}>
              {item.text}
            </AppText>
          </View>
        )}
      />
      <View style={styles.dots}>
        {slides.map((slide, i) => (
          <View key={slide.title} style={[styles.dot, i === index ? styles.dotActive : null]} />
        ))}
      </View>
      <Button testID="onboarding-next" title="Get started" onPress={next} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.surface },
  slide: { paddingHorizontal: Gutter },
  imageBox: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', maxWidth: 360, height: 280 },
  text: { marginTop: 12, minHeight: 48 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 40, marginBottom: 64 },
  dot: { width: 12, height: 5, borderRadius: 2.5, backgroundColor: Colors.border },
  dotActive: { width: 32, backgroundColor: Colors.primary },
  button: { marginHorizontal: Gutter },
});
