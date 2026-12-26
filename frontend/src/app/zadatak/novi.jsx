import { router, useLocalSearchParams } from 'expo-router';
import { api } from '@/api/client';
import TaskForm from '@/components/TaskForm';
import Waiting from '@/components/Waiting';
import { useLoad } from '@/hooks/useLoad';

export default function NewTaskScreen() {
  const { projekat } = useLocalSearchParams();
  const { data: project, error, load } = useLoad(`/projects/${projekat}`);
  if (!project || error) return <Waiting error={error} onRetry={load} />;

  async function save(values) {
    await api.post(`/projects/${projekat}/tasks`, values);
    router.back();
  }

  return <TaskForm members={project.members} buttonTitle="Dodaj zadatak" onSave={save} />;
}
