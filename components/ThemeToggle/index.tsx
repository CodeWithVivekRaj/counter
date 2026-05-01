import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../../store/useAppStore';

export function ThemeToggle() {
  const isDark      = useAppStore((s) => s.isDark);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const theme       = useTheme();

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: theme.SURFACE, borderColor: theme.BORDER }]}
      onPress={toggleTheme}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <Ionicons
        name={isDark ? 'sunny-outline' : 'moon-outline'}
        size={18}
        color={theme.GOLD}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width:        36,
    height:       36,
    borderRadius: 18,
    borderWidth:  StyleSheet.hairlineWidth,
    alignItems:   'center',
    justifyContent: 'center',
  },
});
