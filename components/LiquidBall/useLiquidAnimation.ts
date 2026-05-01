import { useEffect } from 'react';
import {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const MIN_FILL = 0.25; // guaranteed minimum visible fluid after first request

// Convert HSL → hex so we can generate programmatic colour stops
function hslToHex(h: number, s: number, l: number): string {
  const sn = s / 100;
  const ln = l / 100;
  const a  = sn * Math.min(ln, 1 - ln);
  const ch = (n: number) => {
    const k   = (n + h / 30) % 12;
    const val = ln - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * val).toString(16).padStart(2, '0');
  };
  return `#${ch(0)}${ch(8)}${ch(4)}`;
}

// 101 evenly-spaced stops: 0.00, 0.01, 0.02 … 1.00
// Hue sweeps 120° (green) → 0° (red) as fill rises
const FILL_INPUT    = Array.from({ length: 101 }, (_, i) => i / 100);
const LIQUID_COLORS = FILL_INPUT.map((r) => r === 0 ? '#0e0f1400' : hslToHex(120 * (1 - r), 65, 38) + 'bb');
const TEXT_COLORS   = FILL_INPUT.map((r) => r === 0 ? '#565b73' : hslToHex(120 * (1 - r), 80, 62));
const BORDER_COLORS = FILL_INPUT.map((r) => r === 0 ? '#2a2d3a' : hslToHex(120 * (1 - r), 70, 42) + '99');

export function useLiquidAnimation(count: number, circleSize: number, maxCount: number) {
  const blobSize       = circleSize * 1.2;
  const maxTranslateY  = (circleSize + blobSize) / 2 * 0.85;

  const fillRatio = useSharedValue(0);
  const rotate    = useSharedValue(0);
  const pulse     = useSharedValue(1);

  // SharedValues (fillRatio, pulse) are stable refs — intentionally omitted from deps
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const target = count === 0 ? 0 : Math.max(MIN_FILL, Math.min(count / maxCount, 1));
    fillRatio.value = withSpring(target, {
      damping: 20, stiffness: 48, mass: 1.6,
    });
    if (count > 0) {
      pulse.value = withSequence(
        withTiming(1.06, { duration: 90 }),
        withSpring(1, { damping: 8, stiffness: 180 })
      );
    }
  }, [count]);

  // rotate is a stable SharedValue — runs once on mount to start the infinite loop
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    rotate.value = withRepeat(
      withTiming(360, { duration: 8000, easing: Easing.linear }),
      -1
    );
  }, []);

  const circleStyle = useAnimatedStyle(() => ({
    transform:       [{ scale: pulse.value }],
    backgroundColor: interpolateColor(fillRatio.value, FILL_INPUT, LIQUID_COLORS),
    borderColor:     interpolateColor(fillRatio.value, FILL_INPUT, BORDER_COLORS),
    borderWidth:     interpolate(fillRatio.value, [0, 1], [1.5, 3], 'clamp'),
  }));

  const blobStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(fillRatio.value, [0, 1], [0, -maxTranslateY], 'clamp') },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  const countStyle = useAnimatedStyle(() => ({
    color:    interpolateColor(fillRatio.value, FILL_INPUT, TEXT_COLORS),
    fontSize: interpolate(fillRatio.value, [0, 1], [circleSize * 0.24, circleSize * 0.36], 'clamp'),
  }));

  return { circleStyle, blobStyle, countStyle, blobSize };
}
