import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { Item } from '../../types';

type Props = {
  item: Item;
};

export function ItemRow({ item }: Props) {
  const theme = useTheme();

  return (
    <View style={styles.row}>
      <Text style={[styles.index, { color: theme.TEXT_SECONDARY }]}>
        {String(item.id).padStart(2, '0')}
      </Text>
      <Text style={[styles.title, { color: theme.TEXT_PRIMARY }]}>
        {item.title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems:    'flex-start',
    paddingVertical: 14,
    gap: 16,
  },
  index: {
    fontSize:      11,
    letterSpacing: 1,
    marginTop:     2,
    width:         20,
  },
  title: {
    flex:       1,
    fontSize:   14,
    lineHeight: 22,
    fontWeight: '300',
  },
});
