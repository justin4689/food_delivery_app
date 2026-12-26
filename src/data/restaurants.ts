import type { ImageProps } from 'expo-image';

export type CategoryId = 'sandwich' | 'pizza' | 'burger' | 'chicken' | 'coffee';

export type Restaurant = {
  id: string;
  name: string;
  open: boolean;
  category: CategoryId;
  kind: string;
  tags: string[];
  address: string;
  rating: number;
  distanceKm: number;
  minutes: number;
  /** 0 means free shipping. */
  deliveryFee: number;
  discount: boolean;
  cover: ImageProps['source'];
  /** Set when the cover is a logo that must not be cropped. */
  coverColor?: string;
  tile?: ImageProps['source'];
};

export const categories = [
  { id: 'sandwich', name: 'Sandwich', icon: 'sandwich' },
  { id: 'pizza', name: 'Pizza', icon: 'pizza' },
  { id: 'burger', name: 'Burgers', icon: 'burger' },
] as const;

export const restaurants: Restaurant[] = [
  {
    id: 'subway',
    name: 'Subway',
    open: true,
    category: 'sandwich',
    kind: 'Fast food',
    tags: ['Sandwich', 'Salad', 'Cookies'],
    address: 'Santa Nella, CA 95322',
    rating: 4.5,
    distanceKm: 1.5,
    minutes: 20,
    deliveryFee: 0,
    discount: true,
    cover: require('@/assets/images/brands/subway-cover.png'),
    tile: require('@/assets/images/brands/subway-tile.png'),
  },
  {
    id: 'taco-bell',
    name: 'Taco Bell',
    open: false,
    category: 'sandwich',
    kind: 'Fast food',
    tags: ['Tacos', 'Burrito', 'Nachos'],
    address: 'Santa Nella, CA 95322',
    rating: 4.5,
    distanceKm: 0.2,
    minutes: 10,
    deliveryFee: 2.5,
    discount: false,
    cover: require('@/assets/images/brands/taco-bell-cover.png'),
    tile: require('@/assets/images/brands/taco-bell-tile.png'),
  },
  {
    id: 'burger-king',
    name: 'Burger King',
    open: true,
    category: 'burger',
    kind: 'Fast food',
    tags: ['Burger', 'Rice', 'Spaghetti'],
    address: '1453 W Manchester Ave Los Angeles CA 90047',
    rating: 4.8,
    distanceKm: 2.6,
    minutes: 15,
    deliveryFee: 0,
    discount: true,
    cover: require('@/assets/images/brands/burger-king-hero.png'),
    tile: require('@/assets/images/brands/burger-king-tile.png'),
  },
  {
    id: 'kfc',
    name: 'KFC',
    open: true,
    category: 'chicken',
    kind: 'Fast food',
    tags: ['Fastfood', 'Chicken', 'Rice'],
    address: '340 N Western Ave Los Angeles CA 90004',
    rating: 4.0,
    distanceKm: 3.0,
    minutes: 25,
    deliveryFee: 0,
    discount: false,
    cover: require('@/assets/images/brands/kfc-cover.png'),
  },
  {
    id: 'starbucks',
    name: 'Starbucks',
    open: true,
    category: 'coffee',
    kind: 'Coffee',
    tags: ['Coffee', 'Tea', 'Cake'],
    address: '8700 Beverly, CA 90048',
    rating: 4.5,
    distanceKm: 1.5,
    minutes: 12,
    deliveryFee: 3,
    discount: false,
    cover: require('@/assets/images/brands/starbucks-cover.png'),
    tile: require('@/assets/images/brands/starbucks-tile.png'),
  },
  {
    id: 'pizza-hut',
    name: 'Pizza Hut',
    open: true,
    category: 'pizza',
    kind: 'Pizza',
    tags: ['Pizza', 'Pasta', 'Wings'],
    address: '2616 S Vermont Ave Los Angeles CA 90007',
    rating: 4.3,
    distanceKm: 2.1,
    minutes: 30,
    deliveryFee: 5,
    discount: true,
    cover: require('@/assets/images/brands/pizza-hut-tile.png'),
    coverColor: '#C10B28',
    tile: require('@/assets/images/brands/pizza-hut-tile.png'),
  },
  {
    id: 'mcdonalds',
    name: 'McDonald’s',
    open: true,
    category: 'burger',
    kind: 'Fast food',
    tags: ['Burger', 'Fries', 'Ice cream'],
    address: '1800 S Western Ave Los Angeles CA 90006',
    rating: 4.2,
    distanceKm: 1.9,
    minutes: 18,
    deliveryFee: 7.5,
    discount: false,
    cover: require('@/assets/images/brands/mcdonalds-tile.png'),
    coverColor: '#C10B28',
    tile: require('@/assets/images/brands/mcdonalds-tile.png'),
  },
];

export const getRestaurant = (id: string) => restaurants.find((restaurant) => restaurant.id === id);
