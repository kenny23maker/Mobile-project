import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import Button from '@/components/Button';
import Field from '@/components/Field';
import FormPage from '@/components/FormPage';
import { useSubmit } from '@/hooks/useSubmit';
import { useSession } from '@/session/SessionContext';
import { colors } from '@/theme';

export default function RegisterScreen() {
  const { register } = useSession();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { submit, busy, message, fields } = useSubmit(register);

  return (
    <FormPage centered message={message}>
      <Text style={styles.title}>Novi nalog</Text>
      <Field
        label="Ime i prezime"
        value={fullName}
        onChangeText={setFullName}
        autoComplete="name"
        error={fields.full_name}
      />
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
        label="Lozinka (najmanje 8 znakova)"
        value={password}
        onChangeText={setPassword}
        autoComplete="new-password"
        secureTextEntry
        error={fields.password}
      />
      <Button
        title="Napravi nalog"
        busy={busy}
        onPress={() => submit({ full_name: fullName, email, password })}
      />
      <Link href="/prijava" replace style={styles.link}>
        Već imam nalog
      </Link>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.ink, fontSize: 32, fontWeight: '800' },
  link: { padding: 8, color: colors.ink, fontWeight: '600', textAlign: 'center' },
});
