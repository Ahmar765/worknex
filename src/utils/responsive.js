import { Dimensions, useWindowDimensions, PixelRatio } from 'react-native';

const BASE_WIDTH = 375;

function getWindow() {
  return Dimensions.get('window');
}

function getScaleFactor() {
  const { width } = getWindow();
  const raw = width / BASE_WIDTH;
  return Math.min(Math.max(raw, 0.78), 1.45);
}

/**
 * Scale value by current screen width (base 375). Re-reads dimensions each call (rotation-safe).
 */
export const scale = (size) =>
  Math.round(PixelRatio.roundToNearestPixel(size * getScaleFactor()));

/**
 * Scale font size (capped at 1.2x relative to scale factor)
 */
export const fontScale = (size) =>
  Math.round(size * Math.min(getScaleFactor(), 1.2));

/**
 * Width percentage of current window
 */
export const wp = (pct) => {
  const { width } = getWindow();
  return Math.round(PixelRatio.roundToNearestPixel((width * pct) / 100));
};

/**
 * Height percentage of current window
 */
export const hp = (pct) => {
  const { height } = getWindow();
  return Math.round(PixelRatio.roundToNearestPixel((height * pct) / 100));
};

export const rs = scale;
export const fs = fontScale;

export function getDimensionsSnapshot() {
  const { width, height } = getWindow();
  return {
    width,
    height,
    isSmallDevice: width < 360,
    isLargeDevice: width >= 414,
    isTablet: width >= 600,
  };
}

/**
 * Hook for layout that must track rotation / split-screen (preferred for screens).
 */
export function useResponsive() {
  const { width, height } = useWindowDimensions();
  const sf = Math.min(Math.max(width / BASE_WIDTH, 0.78), 1.45);

  return {
    width,
    height,
    scale: (size) => Math.round(size * sf),
    fontScale: (size) => Math.round(size * Math.min(sf, 1.2)),
    wp: (pct) => Math.round((width * pct) / 100),
    hp: (pct) => Math.round((height * pct) / 100),
    isSmallDevice: width < 360,
    isLargeDevice: width >= 414,
    isTablet: width >= 600,
  };
}
