import { router, useLocalSearchParams } from 'expo-router';
import { api } from '@/api/client';
import TaskForm from '@/components/TaskForm';
import Waiting from '@/components/Waiting';
import { useLoad } from '@/hooks/useLoad';

export default function EditTaskScreen() {
  const { id, projekat } = useLocalSearchParams();
  const task = useLoad(`/tasks/${id}`);
  const project = useLoad(`/projects/${projekat}`);

  const error = task.error || project.error;
  if (error || !task.data || !project.data) {
    return <Waiting error={error} onRetry={() => Promise.all([task.load(), project.load()])} />;
  }

  async function save(values) {
    await api.put(`/tasks/${id}`, values);
    router.back();
  }

  return (
    <TaskForm
      task={task.data}
      members={project.data.members}
      buttonTitle="Sačuvaj izmene"
      onSave={save}
    />
  );
}
