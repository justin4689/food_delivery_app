import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Stars } from '@/components/stars';
import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Colors } from '@/constants/theme';
import type { Review } from '@/data/reviews';

export function ReviewItem({ review }: { review: Review }) {
  const [liked, setLiked] = useState(false);
  return (
    <View style={styles.item}>
      <View style={styles.header}>
        <Image source={review.avatar} style={styles.avatar} />
        <View style={styles.flex}>
          <View style={styles.between}>
            <AppText numberOfLines={1} style={styles.shrink}>
              {review.author}
            </AppText>
            <AppText variant="caption">{review.date}</AppText>
          </View>
          <Stars value={review.stars} />
        </View>
      </View>
      <AppText variant="caption" color={Colors.ink} style={styles.text}>
        {review.text}
      </AppText>
      <View style={styles.between}>
        <Pressable
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Like this review"
          accessibilityState={{ selected: liked }}
          onPress={() => setLiked((value) => !value)}
          style={styles.likes}>
          <Icon name="heart" size={20} color={liked ? Colors.primary : Colors.icon} />
          <AppText variant="caption" color={Colors.primary}>
            {review.likes + (liked ? 1 : 0)} likes
          </AppText>
        </Pressable>
        <Icon name="flag" size={16} />
      </View>
      {review.photos ? (
        <View style={styles.photos}>
          {review.photos.map((photo, index) => (
            <View key={index} style={styles.photo}>
              <Image source={photo} style={styles.fill} />
              {review.morePhotos && index === review.photos!.length - 1 ? (
                <View style={styles.more}>
                  <AppText color={Colors.surface}>+{review.morePhotos}</AppText>
                </View>
              ) : null}
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  shrink: { flexShrink: 1 },
  fill: { flex: 1 },
  item: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: Colors.line },
  header: { flexDirection: 'row', gap: 16 },
  avatar: { width: 40, height: 40 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  text: { marginTop: 12, marginBottom: 4 },
  likes: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  photos: { flexDirection: 'row', gap: 8, marginTop: 8 },
  photo: { flex: 1, aspectRatio: 55 / 56, borderRadius: 8, overflow: 'hidden' },
  more: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
});
