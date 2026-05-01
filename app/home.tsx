import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FetchButton, Header, ItemList, LiquidBall } from '../components';
import { useTheme } from '../hooks/useTheme';
import { useFetchItems } from '../hooks/useFetchItems';
import { useAppStore } from '../store/useAppStore';

export default function HomeScreen() {
  const insets     = useSafeAreaInsets();
  const theme      = useTheme();
  const { pressCount, items, loading, error } = useAppStore();
  const fetchItems = useFetchItems();

  return (
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: theme.BG }]}>
      <Header />
      <View style={styles.topSection}>
        <View style={styles.row}>
          <View style={styles.buttonWrapper}>
            <FetchButton onPress={fetchItems} loading={loading} />
          </View>
          <LiquidBall count={pressCount} maxCount={20} />
        </View>
        {error && <Text style={[styles.error, { color: theme.ERROR }]}>{error}</Text>}
      </View>
      <View style={[styles.divider, { backgroundColor: theme.BORDER }]} />
      <ItemList items={items} loading={loading} error={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:              1,
    paddingHorizontal: 28,
  },
  divider: {
    height:         StyleSheet.hairlineWidth,
    marginVertical: 24,
  },
  topSection: {
    maxHeight: '35%',
  },
  row: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           16,
  },
  buttonWrapper: {
    flex: 1,
  },
  error: {
    fontSize:      12,
    letterSpacing: 0.5,
    marginTop:     12,
  },
});
