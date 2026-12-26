import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';

export default function Empty({ title, hint }) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.hint}>{hint}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', paddingVertical: 48, paddingHorizontal: 24, gap: 6 },
  title: { color: colors.ink, fontSize: 17, fontWeight: '700', textAlign: 'center' },
  hint: { color: colors.muted, fontSize: 15, textAlign: 'center' },
});
