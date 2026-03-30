import { scale, fontScale, wp } from '../utils/responsive';

export { scale, fontScale, wp } from '../utils/responsive';

export const colors = {
  primary: '#007bff',
  primaryDark: '#0056b3',
  primaryLight: '#ADD8E6',
  primaryLightBg: '#E6F4FE',
  logoCardBg: '#F2F7FF',
  logoNavy: '#0A1C47',
  white: '#FFFFFF',
  black: '#000000',
  textDark: '#333333',
  textLight: '#666666',
  textMuted: '#999999',
  background: '#FFFFFF',
  greyLight: '#CCCCCC',
  greyBorder: '#E5E5E5',
  red: '#E53E3E',
  green: '#28a745',
  orange: '#F59E0B',
  purple: '#7C3AED',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Responsive spacing (scales with screen width)
export const rspacing = {
  xs: scale(4),
  sm: scale(8),
  md: scale(16),
  lg: scale(24),
  xl: scale(32),
  xxl: scale(48),
  screen: wp(6.4), // ~24px at 375
};

// Responsive font sizes
export const rfonts = {
  xs: fontScale(11),
  sm: fontScale(12),
  md: fontScale(14),
  lg: fontScale(16),
  xl: fontScale(18),
  xxl: fontScale(20),
  title: fontScale(22),
  hero: fontScale(24),
};
