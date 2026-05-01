import { type Theme, darkTheme, lightTheme } from '../constants/theme';
import { useAppStore } from '../store/useAppStore';

export function useTheme(): Theme {
  const isDark = useAppStore((s) => s.isDark);
  return isDark ? darkTheme : lightTheme;
}
