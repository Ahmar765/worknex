import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { scale, fontScale, wp } from '../utils/responsive';

/**
 * Layout tokens that update when the window size changes (rotation, split view, different phones).
 */
export default function useResponsiveLayout() {
  const { width, height } = useWindowDimensions();

  return useMemo(() => {
    const screenPadding = wp(6.4);
    const maxContentWidth = Math.min(width - screenPadding * 2, 520);
    return {
      width,
      height,
      screenPadding,
      maxContentWidth,
      isCompact: width < 360,
      isTablet: width >= 600,
      rspacing: {
        xs: scale(4),
        sm: scale(8),
        md: scale(16),
        lg: scale(24),
        xl: scale(32),
        xxl: scale(48),
        screen: screenPadding,
      },
      rfonts: {
        xs: fontScale(11),
        sm: fontScale(12),
        md: fontScale(14),
        lg: fontScale(16),
        xl: fontScale(18),
        xxl: fontScale(20),
        title: fontScale(22),
        hero: fontScale(24),
      },
    };
  }, [width, height]);
}
