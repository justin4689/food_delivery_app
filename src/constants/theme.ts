/** Design tokens taken from the "Cook" Figma UI kit. */
export const Colors = {
  primary: '#EF9F27',
  ink: '#172B4D',
  muted: '#7A869A',
  placeholder: 'rgba(122, 134, 154, 0.5)',
  icon: '#C1C7D0',
  iconDark: '#42526E',
  line: '#F4F5F7',
  border: '#EBECF0',
  background: '#F4F5F7',
  surface: '#FFFFFF',
  success: '#00875A',
  successBright: '#36B37E',
  accent: '#FFC400',
  cream: '#FFFAE5',
  peach: 'rgba(255, 235, 229, 0.3)',
  facebook: 'rgba(24, 119, 242, 0.05)',
  scrim: 'rgba(23, 43, 77, 0.4)',
} as const;

export const Fonts = {
  regular: 'DMSans_400Regular',
  medium: 'DMSans_500Medium',
  bold: 'DMSans_700Bold',
} as const;

export const Radius = { field: 15, card: 15, sheet: 30 } as const;

/** Horizontal margin shared by every screen of the kit. */
export const Gutter = 35;
export const CardMargin = 15;

/** Keeps the phone layout readable on tablets and on the web. */
export const MaxContentWidth = 600;

/** Room left at the end of tab screens: the tab bar overlaps them by its corner radius. */
export const TabBarSpace = Radius.sheet + 8;
