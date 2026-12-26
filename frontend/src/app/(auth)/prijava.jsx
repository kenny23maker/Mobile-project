import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import Button from '@/components/Button';
import Field from '@/components/Field';
import FormPage from '@/components/FormPage';
import { useSubmit } from '@/hooks/useSubmit';
import { useSession } from '@/session/SessionContext';
import { colors } from '@/theme';

export default function LoginScreen() {
  const { login } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { submit, busy, message, fields } = useSubmit(login);

  return (
    <FormPage centered message={message}>
      <Text style={styles.title}>Prijava</Text>
      <Field
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        error={fields.email}
      />
      <Field
        label="Lozinka"
        value={password}
        onChangeText={setPassword}
        autoComplete="current-password"
        secureTextEntry
        error={fields.password}
      />
      <Button title="Prijavi se" busy={busy} onPress={() => submit({ email, password })} />
      <Link href="/registracija" replace style={styles.link}>
        Nemam nalog
      </Link>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.ink, fontSize: 32, fontWeight: '800' },
  link: { padding: 8, color: colors.ink, fontWeight: '600', textAlign: 'center' },
});
