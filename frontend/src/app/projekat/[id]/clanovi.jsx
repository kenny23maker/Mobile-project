import { router, useLocalSearchParams } from 'expo-router';
import { Share, ScrollView, StyleSheet, Text, View } from 'react-native';
import { api } from '@/api/client';
import Button from '@/components/Button';
import Waiting from '@/components/Waiting';
import { useLoad } from '@/hooks/useLoad';
import { useSubmit } from '@/hooks/useSubmit';
import { useSession } from '@/session/SessionContext';
import { colors, radius } from '@/theme';
import { confirm } from '@/utils/confirm';

export default function MembersScreen() {
  const { id } = useLocalSearchParams();
  const { data: project, error, load } = useLoad(`/projects/${id}`);
  if (!project || error) return <Waiting error={error} onRetry={load} />;

  return <Members project={project} onChange={load} />;
}

function Members({ project, onChange }) {
  const { user } = useSession();
  const isOwner = project.role === 'owner';

  const removal = useSubmit(async (member) => {
    if (!(await confirm(`Ukloniti člana ${member.full_name}?`, 'Ukloni'))) return;
    await api.remove(`/projects/${project.id}/members/${member.id}`);
    await onChange();
  });

  const exit = useSubmit(async () => {
    const question = isOwner ? 'Obrisati projekat i sve zadatke?' : 'Napustiti projekat?';
    if (!(await confirm(question, isOwner ? 'Obriši' : 'Napusti'))) return;

    await api.remove(isOwner ? `/projects/${project.id}` : `/projects/${project.id}/members/${user.id}`);
    router.dismissTo('/projekti');
  });

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.codeBox}>
        <Text style={styles.codeLabel}>Kod za ulazak u projekat</Text>
        <Text selectable style={styles.code}>
          {project.join_code}
        </Text>
        <Button
          title="Podeli kod"
          kind="outline"
          onPress={() =>
            Share.share({ message: `Uđi u projekat "${project.title}" sa kodom ${project.join_code}` }).catch(
              () => {}
            )
          }
        />
      </View>

      {project.members.map((member) => (
        <View key={member.id} style={styles.row}>
          <View style={styles.person}>
            <Text style={styles.name}>
              {member.full_name}
              {member.id === user.id ? ' (ti)' : ''}
            </Text>
            <Text style={styles.meta}>
              {member.role === 'owner' ? 'Vlasnik' : 'Član'}, {member.email}
            </Text>
          </View>
          {isOwner && member.id !== user.id ? (
            <Button title="Ukloni" kind="danger" onPress={() => removal.submit(member)} />
          ) : null}
        </View>
      ))}

      {removal.message || exit.message ? (
        <Text style={styles.error}>{removal.message || exit.message}</Text>
      ) : null}
      <Button
        title={isOwner ? 'Obriši projekat' : 'Napusti projekat'}
        kind="danger"
        busy={exit.busy}
        onPress={exit.submit}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12 },
  codeBox: { padding: 18, gap: 10, borderRadius: radius, backgroundColor: colors.accentSoft },
  codeLabel: { color: colors.ink, fontSize: 14, textAlign: 'center' },
  code: { color: colors.ink, fontSize: 34, fontWeight: '800', letterSpacing: 8, textAlign: 'center' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius,
    backgroundColor: colors.card,
  },
  person: { flex: 1, gap: 3 },
  name: { color: colors.ink, fontSize: 16, fontWeight: '600' },
  meta: { color: colors.muted, fontSize: 13 },
  error: { color: colors.red, textAlign: 'center' },
});
