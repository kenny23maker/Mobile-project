import { router } from 'expo-router';
import { api } from '@/api/client';
import ProjectForm from '@/components/ProjectForm';

export default function NewProjectScreen() {
  async function save(values) {
    const project = await api.post('/projects', values);
    router.replace(`/projekat/${project.id}`);
  }

  return <ProjectForm buttonTitle="Napravi projekat" onSave={save} />;
}
