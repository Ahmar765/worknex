import { Dimensions, useWindowDimensions, PixelRatio } from 'react-native';

const BASE_WIDTH = 375;
const { width: WIDTH, height: HEIGHT } = Dimensions.get('window');

const scaleFactor = Math.min(WIDTH / BASE_WIDTH, 1.4);

/**
 * Scale value by screen width (base 375)
 */
export const scale = (size) =>
  Math.round(PixelRatio.roundToNearestPixel(size * scaleFactor));

/**
 * Scale font size (capped at 1.2x)
 */
export const fontScale = (size) =>
  Math.round(size * Math.min(scaleFactor, 1.2));

/**
 * Width percentage
 */
export const wp = (pct) =>
  Math.round(PixelRatio.roundToNearestPixel((WIDTH * pct) / 100));

/**
 * Height percentage
 */
export const hp = (pct) =>
  Math.round(PixelRatio.roundToNearestPixel((HEIGHT * pct) / 100));

export const rs = scale;
export const fs = fontScale;

export const dimensions = {
  width: WIDTH,
  height: HEIGHT,
  isSmallDevice: WIDTH < 360,
  isLargeDevice: WIDTH >= 414,
};

/**
 * Hook for dynamic dimension updates (e.g. rotation)
 */
export function useResponsive() {
  const { width, height } = useWindowDimensions();
  const sf = Math.min(width / BASE_WIDTH, 1.4);

  return {
    width,
    height,
    scale: (size) => Math.round(size * sf),
    fontScale: (size) => Math.round(size * Math.min(sf, 1.2)),
    wp: (pct) => Math.round((width * pct) / 100),
    hp: (pct) => Math.round((height * pct) / 100),
    isSmallDevice: width < 360,
    isLargeDevice: width >= 414,
  };
}
