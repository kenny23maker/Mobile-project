import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '@/theme';
import { formatDate } from '@/utils/dates';
import { isLate } from '@/utils/tasks';

const ICONS = {
  todo: { name: 'ellipse-outline', color: colors.muted },
  doing: { name: 'contrast', color: '#B57F00' },
  done: { name: 'checkmark-circle', color: colors.green },
};

export default function TaskRow({ task, showProject, onPress }) {
  const icon = ICONS[task.status];
  const owner = showProject ? task.project.title : task.assignee?.full_name ?? 'Nije dodeljen';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Ionicons name={icon.name} size={24} color={icon.color} />
      <View style={styles.middle}>
        <Text style={[styles.title, task.status === 'done' && styles.done]}>{task.title}</Text>
        <Text style={styles.meta}>
          {owner}
          {task.due_date ? (
            <Text style={isLate(task) && styles.late}>{`, rok ${formatDate(task.due_date)}`}</Text>
          ) : null}
        </Text>
      </View>
      {task.priority === 3 && task.status !== 'done' ? (
        <Ionicons name="flag" size={18} color={colors.red} accessibilityLabel="Visok prioritet" />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  pressed: { backgroundColor: colors.blueSoft },
  middle: { flex: 1, gap: 3 },
  title: { color: colors.ink, fontSize: 16, fontWeight: '600' },
  done: { color: colors.muted, textDecorationLine: 'line-through' },
  meta: { color: colors.muted, fontSize: 13 },
  late: { color: colors.red, fontWeight: '700' },
});
