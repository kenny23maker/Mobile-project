import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';

export default function Steps({ counts }) {
  const total = counts.todo + counts.doing + counts.done;

  return (
    <View style={styles.wrap}>
      <View style={styles.track}>
        <View style={{ flex: counts.done, backgroundColor: colors.green }} />
        <View style={{ flex: counts.doing, backgroundColor: colors.accent }} />
        <View style={{ flex: counts.todo }} />
      </View>
      <Text style={styles.text}>
        {total === 0 ? 'Još nema zadataka' : `Gotovo ${counts.done} od ${total}, u toku ${counts.doing}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  track: {
    height: 8,
    flexDirection: 'row',
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: colors.line,
  },
  text: { color: colors.muted, fontSize: 13 },
});
