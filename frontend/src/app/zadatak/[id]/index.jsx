import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { api } from '@/api/client';
import Button from '@/components/Button';
import Choice from '@/components/Choice';
import Field from '@/components/Field';
import FormPage from '@/components/FormPage';
import Waiting from '@/components/Waiting';
import { useLoad } from '@/hooks/useLoad';
import { useSubmit } from '@/hooks/useSubmit';
import { useSession } from '@/session/SessionContext';
import { colors, radius } from '@/theme';
import { confirm } from '@/utils/confirm';
import { formatDate, formatMoment } from '@/utils/dates';
import { isLate, PRIORITIES, STATUSES } from '@/utils/tasks';

export default function TaskScreen() {
  const { id } = useLocalSearchParams();
  const { user } = useSession();
  const { data: task, setData: setTask, error, load } = useLoad(`/tasks/${id}`);
  const comments = useLoad(`/tasks/${id}/comments`);
  const [text, setText] = useState('');

  const status = useSubmit(async (value) => {
    setTask(await api.patch(`/tasks/${id}/status`, { status: value }));
  });
  const newComment = useSubmit(async () => {
    await api.post(`/tasks/${id}/comments`, { body: text });
    setText('');
    await comments.load();
  });
  const removeComment = useSubmit(async (commentId) => {
    if (!(await confirm('Obrisati komentar?', 'Obriši'))) return;
    await api.remove(`/tasks/${id}/comments/${commentId}`);
    await comments.load();
  });
  const removeTask = useSubmit(async () => {
    if (!(await confirm('Obrisati zadatak?', 'Obriši'))) return;
    await api.remove(`/tasks/${id}`);
    router.back();
  });

  if (!task || error) return <Waiting error={error} onRetry={load} />;

  const priority = PRIORITIES.find((item) => item.value === task.priority).label;

  return (
    <FormPage
      message={status.message || newComment.message || removeComment.message || removeTask.message}
    >
      <View style={styles.block}>
        <Text style={styles.project}>{task.project.title}</Text>
        <Text style={styles.title}>{task.title}</Text>
        {task.details ? <Text style={styles.text}>{task.details}</Text> : null}
      </View>

      <Choice label="Status" options={STATUSES} value={task.status} onChange={status.submit} />

      <View style={styles.facts}>
        <Text style={styles.text}>Radi: {task.assignee?.full_name ?? 'niko'}</Text>
        <Text style={styles.text}>Prioritet: {priority.toLowerCase()}</Text>
        <Text style={[styles.text, isLate(task) && styles.late]}>
          Rok: {task.due_date ? formatDate(task.due_date) : 'nije zadat'}
        </Text>
      </View>

      <View style={styles.actions}>
        <Button
          title="Izmeni"
          kind="outline"
          style={styles.action}
          onPress={() => router.push(`/zadatak/${id}/izmena?projekat=${task.project_id}`)}
        />
        <Button
          title="Obriši"
          kind="danger"
          style={styles.action}
          busy={removeTask.busy}
          onPress={removeTask.submit}
        />
      </View>

      <Text style={styles.heading}>Komentari</Text>
      {comments.error ? <Text style={styles.late}>{comments.error}</Text> : null}
      {comments.data?.length === 0 ? <Text style={styles.text}>Još nema komentara.</Text> : null}
      {comments.data?.map((comment) => (
        <View key={comment.id} style={styles.comment}>
          <Text style={styles.author}>{comment.author.full_name}</Text>
          <Text style={styles.body}>{comment.body}</Text>
          <View style={styles.commentFoot}>
            <Text style={styles.small}>{formatMoment(comment.created_at)}</Text>
            {comment.author.id === user?.id ? (
              <Text
                accessibilityRole="button"
                style={[styles.small, styles.late]}
                onPress={() => removeComment.submit(comment.id)}
              >
                Obriši
              </Text>
            ) : null}
          </View>
        </View>
      ))}
      <Field
        label="Novi komentar"
        value={text}
        onChangeText={setText}
        maxLength={500}
        multiline
        error={newComment.fields.body}
      />
      <Button title="Pošalji komentar" busy={newComment.busy} onPress={newComment.submit} />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  block: { gap: 6 },
  project: { color: colors.muted, fontSize: 14, fontWeight: '600' },
  title: { color: colors.ink, fontSize: 25, fontWeight: '800' },
  text: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  facts: { padding: 14, gap: 4, borderRadius: radius, backgroundColor: colors.blueSoft },
  late: { color: colors.red, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: 10 },
  action: { flex: 1 },
  heading: { marginTop: 6, color: colors.ink, fontSize: 19, fontWeight: '800' },
  comment: {
    padding: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius,
    backgroundColor: colors.card,
  },
  author: { color: colors.ink, fontWeight: '700' },
  body: { color: colors.ink, fontSize: 15, lineHeight: 21 },
  commentFoot: { flexDirection: 'row', justifyContent: 'space-between' },
  small: { color: colors.muted, fontSize: 12 },
});
