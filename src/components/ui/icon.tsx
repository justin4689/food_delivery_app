import { Image } from 'expo-image';
import { Platform, type StyleProp, type ImageStyle } from 'react-native';

const icons = {
  bell: require('@/assets/icons/bell.svg'),
  book: require('@/assets/icons/book.svg'),
  bookmark: require('@/assets/icons/bookmark.svg'),
  burger: require('@/assets/icons/burger.svg'),
  call: require('@/assets/icons/call.svg'),
  card: require('@/assets/icons/card.svg'),
  cash: require('@/assets/icons/cash.svg'),
  chat: require('@/assets/icons/chat.svg'),
  'check-circle': require('@/assets/icons/check-circle.svg'),
  'chevron-left': require('@/assets/icons/chevron-left.svg'),
  'chevron-right': require('@/assets/icons/chevron-right.svg'),
  clear: require('@/assets/icons/clear.svg'),
  clock: require('@/assets/icons/clock.svg'),
  dollar: require('@/assets/icons/dollar.svg'),
  eye: require('@/assets/icons/eye.svg'),
  facebook: require('@/assets/icons/facebook.svg'),
  filter: require('@/assets/icons/filter.svg'),
  flag: require('@/assets/icons/flag.svg'),
  flame: require('@/assets/icons/flame.svg'),
  google: require('@/assets/icons/google.svg'),
  heart: require('@/assets/icons/heart.svg'),
  lock: require('@/assets/icons/lock.svg'),
  logout: require('@/assets/icons/logout.svg'),
  mention: require('@/assets/icons/mention.svg'),
  'minus-circle': require('@/assets/icons/minus-circle.svg'),
  navigate: require('@/assets/icons/navigate.svg'),
  notifications: require('@/assets/icons/notifications.svg'),
  'order-bag': require('@/assets/icons/order-bag.svg'),
  paypal: require('@/assets/icons/paypal.svg'),
  percent: require('@/assets/icons/percent.svg'),
  pin: require('@/assets/icons/pin.svg'),
  pizza: require('@/assets/icons/pizza.svg'),
  'plus-circle': require('@/assets/icons/plus-circle.svg'),
  sandwich: require('@/assets/icons/sandwich.svg'),
  star: require('@/assets/icons/star.svg'),
  success: require('@/assets/icons/success.svg'),
  'tab-explore': require('@/assets/icons/tab-explore.svg'),
  'tab-home': require('@/assets/icons/tab-home.svg'),
  'tab-orders': require('@/assets/icons/tab-orders.svg'),
  'tab-profile': require('@/assets/icons/tab-profile.svg'),
  user: require('@/assets/icons/user.svg'),
  verified: require('@/assets/icons/verified.svg'),
} as const;

export type IconName = keyof typeof icons;

type IconProps = {
  name: IconName;
  size?: number;
  /** Only for single-color icons: their SVG reads the `--color` variable. */
  color?: string;
  style?: StyleProp<ImageStyle>;
};

export function Icon({ name, size = 24, color, style }: IconProps) {
  // `svgVariables` keeps the icon a vector but only exists on native.
  const tint = !color
    ? null
    : Platform.OS === 'web'
      ? { tintColor: color }
      : { svgVariables: { '--color': color } };
  return (
    <Image
      source={icons[name]}
      style={[{ width: size, height: size }, style]}
      contentFit="contain"
      accessible={false}
      {...tint}
    />
  );
}
