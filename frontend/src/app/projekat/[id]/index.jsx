import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Button from '@/components/Button';
import Choice from '@/components/Choice';
import Empty from '@/components/Empty';
import Steps from '@/components/Steps';
import TaskRow from '@/components/TaskRow';
import Waiting from '@/components/Waiting';
import { useLoad } from '@/hooks/useLoad';
import { colors } from '@/theme';
import { formatDate } from '@/utils/dates';
import { STATUSES } from '@/utils/tasks';

const FILTERS = [{ value: 'all', label: 'Svi' }, ...STATUSES];

export default function ProjectScreen() {
  const { id } = useLocalSearchParams();
  const [filter, setFilter] = useState('all');
  const project = useLoad(`/projects/${id}`);
  const tasks = useLoad(`/projects/${id}/tasks`);

  const error = project.error || tasks.error;
  const reload = () => Promise.all([project.load(), tasks.load()]);
  if (error || !project.data || !tasks.data) return <Waiting error={error} onRetry={reload} />;

  const { title, description, deadline, counts, members, role } = project.data;
  const visible = tasks.data.filter((task) => filter === 'all' || task.status === filter);

  return (
    <FlatList
      data={visible}
      keyExtractor={(task) => task.id}
      contentContainerStyle={styles.list}
      refreshing={project.refreshing || tasks.refreshing}
      onRefresh={() => Promise.all([project.refresh(), tasks.refresh()])}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          {description ? <Text style={styles.text}>{description}</Text> : null}
          {deadline ? <Text style={styles.text}>Rok {formatDate(deadline)}</Text> : null}
          <Steps counts={counts} />
          <View style={styles.actions}>
            <Button
              title={`Članovi (${members.length})`}
              kind="outline"
              style={styles.action}
              onPress={() => router.push(`/projekat/${id}/clanovi`)}
            />
            {role === 'owner' ? (
              <Button
                title="Izmeni"
                kind="outline"
                style={styles.action}
                onPress={() => router.push(`/projekat/${id}/izmena`)}
              />
            ) : null}
          </View>
          <Button title="Dodaj zadatak" onPress={() => router.push(`/zadatak/novi?projekat=${id}`)} />
          <Choice options={FILTERS} value={filter} onChange={setFilter} />
        </View>
      }
      renderItem={({ item }) => (
        <TaskRow task={item} onPress={() => router.push(`/zadatak/${item.id}`)} />
      )}
      ListEmptyComponent={<Empty title="Nema zadataka" hint="Dodaj zadatak ili promeni filter." />}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 10, paddingBottom: 40 },
  header: { gap: 14, marginBottom: 6 },
  title: { color: colors.ink, fontSize: 26, fontWeight: '800' },
  text: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  actions: { flexDirection: 'row', gap: 10 },
  action: { flex: 1 },
});
