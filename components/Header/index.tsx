import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { ThemeToggle } from '../ThemeToggle';

export function Header() {
  const theme = useTheme();

  return (
    <View style={[styles.header, { borderBottomColor: theme.BORDER }]}>
      <Text style={[styles.title, { color: theme.TEXT_PRIMARY }]}>Counter</Text>
      <ThemeToggle />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: 8,
  },
  title: {
    fontSize:      16,
    letterSpacing: 3,
    fontWeight:    '300',
  },
});
