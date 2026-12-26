import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';
import Button from './Button';

export default function Waiting({ error, onRetry }) {
  return (
    <View style={styles.box}>
      {error ? (
        <>
          <Text style={styles.text}>{error}</Text>
          <Button title="Pokušaj ponovo" kind="outline" onPress={onRetry} />
        </>
      ) : (
        <ActivityIndicator size="large" color={colors.ink} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 32,
    backgroundColor: colors.paper,
  },
  text: { color: colors.ink, fontSize: 16, textAlign: 'center' },
});
