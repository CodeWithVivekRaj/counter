import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

type Props = {
  onPress: () => void;
  loading: boolean;
};

export function FetchButton({ onPress, loading }: Props) {
  const theme = useTheme();

  // Teal works on both themes — white text readable on deep teal in either mode
  const buttonBg     = theme.ACCENT;
  const contentColor = '#ffffff';

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: buttonBg }]}
      onPress={onPress}
      activeOpacity={0.75}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel="Fetch data"
      accessibilityState={{ disabled: loading, busy: loading }}
    >
      {loading ? (
        <ActivityIndicator color={contentColor} size="small" />
      ) : (
        <View style={styles.inner}>
          <Ionicons
            name="cloud-download-outline"
            size={16}
            color={contentColor}
            style={styles.icon}
          />
          <Text style={[styles.label, { color: contentColor }]}>
            Fetch Data
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical:   16,
    alignItems:        'center',
    borderRadius:      14,
  },
  inner: {
    flexDirection: 'row',
    alignItems:    'center',
  },
  icon: {
    marginRight: 8,
  },
  label: {
    fontSize:      13,
    letterSpacing: 2,
    fontWeight:    '700',
  },
});
