import { useMemo } from 'react';
import useResponsiveLayout from './useResponsiveLayout';

/** Builds StyleSheet from current window dimensions (rotation, resize, web width). */
export default function useResponsiveStyles(factory) {
  const layout = useResponsiveLayout();
  const styles = useMemo(
    () => factory(layout),
    [layout.width, layout.height],
  );
  return { layout, styles };
}
