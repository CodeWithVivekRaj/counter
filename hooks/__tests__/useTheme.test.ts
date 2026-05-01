import { beforeEach } from '@jest/globals';
import { act, renderHook } from '@testing-library/react-native';
import { darkTheme, lightTheme } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';
import { useTheme } from '../useTheme';

beforeEach(() => { useAppStore.setState({ isDark: true }); });

describe('useTheme', () => {
  it('returns darkTheme when isDark is true', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current).toEqual(darkTheme);
  });

  it('returns lightTheme when isDark is false', () => {
    useAppStore.setState({ isDark: false });
    const { result } = renderHook(() => useTheme());
    expect(result.current).toEqual(lightTheme);
  });

  it('updates when theme is toggled', () => {
    const { result, rerender } = renderHook(() => useTheme());
    expect(result.current.BG).toBe(darkTheme.BG);
    act(() => { useAppStore.getState().toggleTheme(); });
    rerender({});
    expect(result.current.BG).toBe(lightTheme.BG);
  });
});
