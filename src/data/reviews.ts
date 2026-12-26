import type { ImageProps } from 'expo-image';

import { restaurants } from '@/data/restaurants';

export type Review = {
  id: string;
  author: string;
  avatar: ImageProps['source'];
  date: string;
  stars: number;
  text: string;
  likes: number;
  photos?: ImageProps['source'][];
  morePhotos?: number;
};

const reviews: Review[] = [
  {
    id: 'eleanor',
    author: 'Eleanor Summers',
    avatar: require('@/assets/images/people/eleanor.png'),
    date: 'Today, 16:40',
    stars: 5,
    text: 'What can I say, it’s fast food. No different to any of the other restaurants, nice with adequate seating.',
    likes: 68,
  },
  {
    id: 'victoria',
    author: 'Victoria Champain',
    avatar: require('@/assets/images/people/victoria.png'),
    date: 'Today, 09:12',
    stars: 5,
    text: 'Food, as always, is good. Both upstairs and downstairs are always clean. Sit upstairs every time, more relaxed feel.',
    likes: 132,
    photos: [
      require('@/assets/images/food/review-1.png'),
      require('@/assets/images/food/review-2.png'),
      require('@/assets/images/food/review-3.png'),
      require('@/assets/images/food/review-4.png'),
      require('@/assets/images/food/review-5.png'),
    ],
    morePhotos: 1,
  },
  {
    id: 'laura',
    author: 'Laura Smith',
    avatar: require('@/assets/images/people/laura.png'),
    date: 'Yesterday, 16:40',
    stars: 3,
    text: 'Amazing food. Lots of choice. We took a while to choose as everything sounded amazing on the menu! Portions were large. Definitely plan to go again.',
    likes: 32,
  },
  {
    id: 'dora',
    author: 'Dora Perry',
    avatar: require('@/assets/images/people/dora.png'),
    date: 'Yesterday, 16:40',
    stars: 1,
    text: 'I popped in for a late lunch on Friday after a long morning working. The service was slow and the food was cold. I will not be returning.',
    likes: 99,
  },
  {
    id: 'eleanor-2',
    author: 'Eleanor Summers',
    avatar: require('@/assets/images/people/eleanor.png'),
    date: 'Yesterday, 12:05',
    stars: 4,
    text: 'Arrived ten minutes early and still hot. The portion was generous, I will order again.',
    likes: 45,
  },
  {
    id: 'nina',
    author: 'Nina Lopez',
    avatar: require('@/assets/images/people/nina.png'),
    date: 'Monday, 20:31',
    stars: 5,
    text: 'My favorite place in the area. The staff is friendly and the order is always right.',
    likes: 87,
  },
  {
    id: 'victoria-2',
    author: 'Victoria Champain',
    avatar: require('@/assets/images/people/victoria.png'),
    date: 'Sunday, 19:22',
    stars: 3,
    text: 'Good taste, but one drink was missing. Support answered quickly.',
    likes: 12,
  },
  {
    id: 'nina-2',
    author: 'Nina Lopez',
    avatar: require('@/assets/images/people/nina.png'),
    date: 'Saturday, 13:48',
    stars: 4,
    text: 'Fresh, well packed and fairly priced. A bit busy at lunch time.',
    likes: 26,
  },
];

/** Demo data: each restaurant shows a different part of the same list. */
export function getReviews(restaurantId: string) {
  const start = restaurants.findIndex((restaurant) => restaurant.id === restaurantId);
  return Array.from({ length: 5 }, (_, index) => reviews[(Math.max(start, 0) + index) % reviews.length]);
}
