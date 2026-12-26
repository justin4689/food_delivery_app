import type { ImageProps } from 'expo-image';

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  kind: string;
  section: 'popular' | 'combo' | 'chicken' | 'signature';
  image: ImageProps['source'];
  /** Cut-out picture used on the detail and order screens. */
  cutout?: ImageProps['source'];
};

const whopper = require('@/assets/images/food/whopper.png');
const doubleBbq = require('@/assets/images/food/double-bbq.png');
const combo = require('@/assets/images/food/combo.png');

/** One demo menu, shared by every restaurant until there is a backend. */
export const dishes: Dish[] = [
  {
    id: 'extreme-cheese',
    name: 'Extreme cheese whopper JR',
    description: 'A signature flame-grilled beef patty topped with smoked bacon.',
    price: 5.99,
    kind: 'Burger',
    section: 'popular',
    image: require('@/assets/images/food/extreme-cheese.png'),
    cutout: whopper,
  },
  {
    id: 'bbq-bacon',
    name: 'Singles BBQ bacon cheese burger',
    description: 'Grilled chicken, crispy bacon and a sweet barbecue sauce.',
    price: 7.99,
    kind: 'Burger',
    section: 'popular',
    image: require('@/assets/images/food/bbq-bacon.png'),
    cutout: doubleBbq,
  },
  {
    id: 'potato-cheese',
    name: 'Potato cheese burger',
    description: 'Golden potato, melted cheese and fresh salad.',
    price: 3.99,
    kind: 'Burger',
    section: 'popular',
    image: require('@/assets/images/food/potato-cheese-burger.png'),
    cutout: whopper,
  },
  {
    id: 'combo-spicy',
    name: 'Combo Spicy Tender',
    description: 'Spicy chicken burger served with fries and a drink.',
    price: 10.15,
    kind: 'Burger combo',
    section: 'combo',
    image: combo,
  },
  {
    id: 'combo-grill',
    name: 'Combo Tender Grilled',
    description: 'Grilled chicken burger served with fries and a drink.',
    price: 10.15,
    kind: 'Burger combo',
    section: 'combo',
    image: combo,
  },
  {
    id: 'combo-bbq',
    name: 'Combo BBQ Bacon',
    description: 'Barbecue bacon burger served with fries and a drink.',
    price: 10.15,
    kind: 'Burger combo',
    section: 'combo',
    image: combo,
  },
  {
    id: 'chicken-bbq',
    name: 'Chicken BBQ',
    description: 'Oven-roasted wings glazed with barbecue sauce.',
    price: 10.15,
    kind: 'Chicken',
    section: 'chicken',
    image: require('@/assets/images/food/chicken-bbq.png'),
  },
  {
    id: 'chicken-crispy',
    name: 'Combo Chicken Crispy',
    description: 'Crispy chicken to share, with fries and a drink.',
    price: 10.15,
    kind: 'Chicken combo',
    section: 'chicken',
    image: require('@/assets/images/food/chicken-crispy.png'),
  },
  {
    id: 'whopper',
    name: 'Whopper',
    description: 'Flame-grilled beef, tomato, lettuce, onion and pickles.',
    price: 2.5,
    kind: 'Burger',
    section: 'signature',
    image: require('@/assets/images/food/result-1.png'),
    cutout: whopper,
  },
  {
    id: 'crispy-duo',
    name: 'Crispy Duo',
    description: 'A long crispy chicken roll and a cheeseburger.',
    price: 4.5,
    kind: 'Burger',
    section: 'signature',
    image: require('@/assets/images/food/result-2.png'),
  },
  {
    id: 'king-menu',
    name: 'King Menu',
    description: 'Burger, fries, nuggets and a large drink.',
    price: 8.5,
    kind: 'Menu',
    section: 'signature',
    image: require('@/assets/images/food/result-3.png'),
  },
  {
    id: 'fries-whopper',
    name: 'Fries Whopper',
    description: 'The classic burger topped with a handful of fries.',
    price: 5.5,
    kind: 'Burger',
    section: 'signature',
    image: require('@/assets/images/food/result-4.png'),
  },
  {
    id: 'garden-burger',
    name: 'Garden Burger',
    description: 'Cucumber, tomato and salad on a toasted bun.',
    price: 4.25,
    kind: 'Burger',
    section: 'signature',
    image: require('@/assets/images/food/result-5.png'),
  },
  {
    id: 'plant-whopper',
    name: 'Plant-based Whopper',
    description: 'The same taste with a 100% plant-based patty.',
    price: 6.25,
    kind: 'Vegetarian',
    section: 'signature',
    image: require('@/assets/images/food/result-6.png'),
  },
];

export const menuSections = [
  { id: 'combo', title: 'Hot Burger Combo' },
  { id: 'chicken', title: 'Fried Chicken' },
  { id: 'signature', title: 'Signature Burgers' },
] as const;

export const getDish = (id: string) => dishes.find((dish) => dish.id === id);

export type Size = 'S' | 'M' | 'L';
export const sizes: Size[] = ['S', 'M', 'L'];
const sizeSupplement: Record<Size, number> = { S: -1, M: 0, L: 1.5 };

export const dishPrice = (dish: Dish, size: Size) => dish.price + sizeSupplement[size];
