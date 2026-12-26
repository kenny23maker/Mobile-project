import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { api } from '@/api/client';
import Button from '@/components/Button';
import Field from '@/components/Field';
import FormPage from '@/components/FormPage';
import { useSubmit } from '@/hooks/useSubmit';
import { colors } from '@/theme';

export default function JoinProjectScreen() {
  const [code, setCode] = useState('');
  const { submit, busy, message } = useSubmit(async () => {
    const project = await api.post('/projects/join', { code });
    router.replace(`/projekat/${project.id}`);
  });

  return (
    <FormPage message={message}>
      <Text style={styles.text}>Kod od 6 znakova ti daje neko ko je već u projektu.</Text>
      <Field
        label="Kod projekta"
        value={code}
        onChangeText={(value) => setCode(value.toUpperCase())}
        autoCapitalize="characters"
        autoCorrect={false}
        maxLength={6}
        style={styles.code}
      />
      <Button title="Uđi u projekat" busy={busy} onPress={submit} />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  text: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  code: { fontSize: 26, fontWeight: '700', letterSpacing: 8, textAlign: 'center' },
});
