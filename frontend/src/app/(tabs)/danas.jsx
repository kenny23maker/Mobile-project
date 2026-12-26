import { router } from 'expo-router';
import { SectionList, StyleSheet, Text } from 'react-native';
import Empty from '@/components/Empty';
import TaskRow from '@/components/TaskRow';
import Waiting from '@/components/Waiting';
import { useLoad } from '@/hooks/useLoad';
import { colors } from '@/theme';
import { groupByDeadline } from '@/utils/tasks';

export default function TodayScreen() {
  const { data: tasks, error, load, refresh, refreshing } = useLoad('/tasks/assigned');
  if (!tasks || error) return <Waiting error={error} onRetry={load} />;

  return (
    <SectionList
      sections={groupByDeadline(tasks)}
      keyExtractor={(task) => task.id}
      contentContainerStyle={styles.list}
      stickySectionHeadersEnabled={false}
      refreshing={refreshing}
      onRefresh={refresh}
      renderSectionHeader={({ section }) => (
        <Text style={[styles.heading, section.title === 'Kasni' && styles.late]}>
          {section.title} ({section.data.length})
        </Text>
      )}
      renderItem={({ item }) => (
        <TaskRow task={item} showProject onPress={() => router.push(`/zadatak/${item.id}`)} />
      )}
      ListEmptyComponent={
        <Empty title="Nemaš otvorenih zadataka" hint="Ovde stižu zadaci koje ti neko dodeli." />
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 10 },
  heading: { marginTop: 8, color: colors.ink, fontSize: 15, fontWeight: '700' },
  late: { color: colors.red },
});
