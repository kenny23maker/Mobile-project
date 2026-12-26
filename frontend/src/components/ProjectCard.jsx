import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '@/theme';
import { formatDate } from '@/utils/dates';
import Steps from './Steps';

export default function ProjectCard({ project, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.top}>
        <Text style={styles.title}>{project.title}</Text>
        {project.role === 'owner' ? <Text style={styles.badge}>Vlasnik</Text> : null}
      </View>
      {project.deadline ? <Text style={styles.date}>Rok {formatDate(project.deadline)}</Text> : null}
      <Steps counts={project.counts} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    gap: 10,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  pressed: { backgroundColor: colors.blueSoft },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { flex: 1, color: colors.ink, fontSize: 18, fontWeight: '700' },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colors.accentSoft,
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  date: { color: colors.muted, fontSize: 14 },
});
