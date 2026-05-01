import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { Item } from '../../types';
import { ItemRow } from '../ItemRow';

type Props = {
  items: Item[];
  loading: boolean;
  error: string | null;
};

export function ItemList({ items, loading, error }: Props) {
  const theme = useTheme();

  return (
    <FlatList<Item>
      data={items}
      keyExtractor={(item) => String(item.id)}
      style={styles.list}
      scrollEventThrottle={16}
      renderItem={({ item }) => <ItemRow item={item} />}
      ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: theme.BORDER }]} />}
      ListEmptyComponent={
        !loading && !error ? (
          <Text style={[styles.hint, { color: theme.TEXT_SECONDARY }]}>
            Press the button to load data.
          </Text>
        ) : null
      }
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  separator: {
    height:     StyleSheet.hairlineWidth,
    marginLeft: 36,
  },
  hint: {
    fontSize:      13,
    letterSpacing: 0.5,
    textAlign:     'center',
    marginTop:     48,
  },
});
