import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { api } from '@/api/client';
import Button from '@/components/Button';
import Field from '@/components/Field';
import FormPage from '@/components/FormPage';
import { useSubmit } from '@/hooks/useSubmit';
import { useSession } from '@/session/SessionContext';
import { colors } from '@/theme';
import { formatDate } from '@/utils/dates';

export default function AccountScreen() {
  const { user, setUser, logout } = useSession();
  const [fullName, setFullName] = useState(user?.full_name ?? '');
  const [saved, setSaved] = useState(false);

  const profile = useSubmit(async () => {
    setUser(await api.patch('/auth/me', { full_name: fullName }));
    setSaved(true);
  });
  const leaving = useSubmit(logout);

  if (!user) return null;

  return (
    <FormPage message={profile.message || leaving.message}>
      <Text style={styles.meta}>
        {user.email}
        {'\n'}Član od {formatDate(user.created_at)}
      </Text>
      <Field
        label="Ime i prezime"
        value={fullName}
        maxLength={60}
        onChangeText={(value) => {
          setFullName(value);
          setSaved(false);
        }}
      />
      <Button title={saved ? 'Sačuvano' : 'Sačuvaj ime'} busy={profile.busy} onPress={profile.submit} />
      <Button title="Odjavi se" kind="danger" busy={leaving.busy} onPress={leaving.submit} />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  meta: { color: colors.muted, fontSize: 15, lineHeight: 22 },
});
