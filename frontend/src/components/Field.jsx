import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius } from '@/theme';

export default function Field({ label, error, multiline, style, ...input }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#8793A5"
        multiline={multiline}
        style={[styles.input, multiline && styles.tall, error && styles.wrong, style]}
        {...input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  input: {
    minHeight: 50,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius,
    backgroundColor: colors.card,
    color: colors.ink,
    fontSize: 16,
  },
  tall: { minHeight: 100, textAlignVertical: 'top' },
  wrong: { borderColor: colors.red },
  error: { color: colors.red, fontSize: 13 },
});
