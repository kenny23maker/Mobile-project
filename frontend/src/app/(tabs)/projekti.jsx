import { router } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import Button from '@/components/Button';
import Empty from '@/components/Empty';
import ProjectCard from '@/components/ProjectCard';
import Waiting from '@/components/Waiting';
import { useLoad } from '@/hooks/useLoad';

export default function ProjectsScreen() {
  const { data: projects, error, load, refresh, refreshing } = useLoad('/projects');
  if (!projects || error) return <Waiting error={error} onRetry={load} />;

  return (
    <FlatList
      data={projects}
      keyExtractor={(project) => project.id}
      contentContainerStyle={styles.list}
      refreshing={refreshing}
      onRefresh={refresh}
      ListHeaderComponent={
        <View style={styles.actions}>
          <Button title="Novi projekat" style={styles.action} onPress={() => router.push('/projekat/novi')} />
          <Button
            title="Imam kod"
            kind="outline"
            style={styles.action}
            onPress={() => router.push('/projekat/pridruzi')}
          />
        </View>
      }
      renderItem={({ item }) => (
        <ProjectCard project={item} onPress={() => router.push(`/projekat/${item.id}`)} />
      )}
      ListEmptyComponent={
        <Empty title="Još nema projekata" hint="Napravi prvi ili uđi u postojeći pomoću koda." />
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  actions: { flexDirection: 'row', gap: 10 },
  action: { flex: 1 },
});
