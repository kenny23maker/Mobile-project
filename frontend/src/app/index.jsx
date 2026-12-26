import { Redirect, router } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/Button';
import { useSession } from '@/session/SessionContext';
import { colors } from '@/theme';
import mark from '@/assets/images/mark.png';

export default function Welcome() {
  const { user } = useSession();
  if (user) return <Redirect href="/danas" />;

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.intro}>
        <Image source={mark} style={styles.mark} />
        <Text style={styles.name}>Etapa</Text>
        <Text style={styles.text}>Podeli projekat na zadatke, pa ih sa ekipom završavaj redom.</Text>
      </View>
      <Button title="Napravi nalog" style={styles.main} onPress={() => router.push('/registracija')} />
      <Text style={styles.link} onPress={() => router.push('/prijava')} accessibilityRole="link">
        Već imam nalog
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, backgroundColor: colors.ink },
  intro: { flex: 1, justifyContent: 'center', gap: 12 },
  mark: { width: 110, height: 110, marginLeft: -4 },
  name: { color: '#FFFFFF', fontSize: 46, fontWeight: '800' },
  text: { maxWidth: 320, color: '#C7D3E5', fontSize: 18, lineHeight: 26 },
  main: { backgroundColor: '#2D4875' },
  link: { padding: 18, color: colors.accent, fontSize: 16, fontWeight: '700', textAlign: 'center' },
});
