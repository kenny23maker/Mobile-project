import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius } from '@/theme';

export default function Button({ title, onPress, kind = 'solid', busy = false, style }) {
  const textColor = { solid: '#FFFFFF', outline: colors.ink, danger: colors.red }[kind];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={busy}
      onPress={onPress}
      style={({ pressed }) => [styles.base, styles[kind], (pressed || busy) && styles.dim, style]}
    >
      {busy ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solid: { backgroundColor: colors.ink },
  outline: { borderWidth: 1.5, borderColor: colors.ink },
  danger: { backgroundColor: colors.redSoft },
  dim: { opacity: 0.6 },
  text: { fontSize: 16, fontWeight: '700' },
});
