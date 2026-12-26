import { router, useLocalSearchParams } from 'expo-router';
import { api } from '@/api/client';
import ProjectForm from '@/components/ProjectForm';
import Waiting from '@/components/Waiting';
import { useLoad } from '@/hooks/useLoad';

export default function EditProjectScreen() {
  const { id } = useLocalSearchParams();
  const { data: project, error, load } = useLoad(`/projects/${id}`);
  if (!project || error) return <Waiting error={error} onRetry={load} />;

  async function save(values) {
    await api.put(`/projects/${id}`, values);
    router.back();
  }

  return <ProjectForm project={project} buttonTitle="Sačuvaj izmene" onSave={save} />;
}
