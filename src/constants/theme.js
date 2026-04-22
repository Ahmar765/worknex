import { scale, fontScale, wp } from '../utils/responsive';

export { scale, fontScale, wp } from '../utils/responsive';

export const colors = {
  primary: '#007bff',
  primaryDark: '#005FCC',
  primaryLight: '#8BC4FF',
  primaryLightBg: '#EAF4FF',
  logoCardBg: '#F3F8FF',
  /** Brand base (style guide) */
  logoNavy: '#001744',
  white: '#FFFFFF',
  black: '#000000',
  textDark: '#2A3347',
  textLight: '#5E6A84',
  textMuted: '#8B95AA',
  background: '#FFFFFF',
  /** Soft screen backdrop (no gradient package needed for flat fallback) */
  backgroundSoft: '#F2F6FC',
  gradientTop: '#DCEBFF',
  gradientMid: '#EEF5FF',
  gradientBottom: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceMuted: '#F8FAFC',
  greyLight: '#CCCCCC',
  greyBorder: '#E5E5E5',
  red: '#E53E3E',
  green: '#28a745',
  orange: '#F59E0B',
  purple: '#7C3AED',
};

/** Shared elevation — use on cards, headers, FAB */
export const shadows = {
  card: {
    shadowColor: '#0A1C47',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 7,
  },
  cardHover: {
    shadowColor: '#007bff',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 10,
  },
  header: {
    shadowColor: '#0A1C47',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  fab: {
    shadowColor: '#007bff',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  button: {
    shadowColor: '#007bff',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  input: {
    shadowColor: '#0A1C47',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

/**
 * Spacing scales with width. Getters recompute when read (works with inline styles each render).
 * For rotation, prefer `useResponsiveLayout` + useMemo(styles, [width]) on each screen.
 */
export const rspacing = {
  get xs() {
    return scale(4);
  },
  get sm() {
    return scale(8);
  },
  get md() {
    return scale(16);
  },
  get lg() {
    return scale(24);
  },
  get xl() {
    return scale(32);
  },
  get xxl() {
    return scale(48);
  },
  get screen() {
    return wp(6.4);
  },
};

export const rfonts = {
  get xs() {
    return fontScale(11);
  },
  get sm() {
    return fontScale(12);
  },
  get md() {
    return fontScale(14);
  },
  get lg() {
    return fontScale(16);
  },
  get xl() {
    return fontScale(18);
  },
  get xxl() {
    return fontScale(20);
  },
  get title() {
    return fontScale(22);
  },
  get hero() {
    return fontScale(24);
  },
};
