import { useState } from 'react';
import { useSubmit } from '@/hooks/useSubmit';
import { formatDate, parseDate } from '@/utils/dates';
import Button from './Button';
import DateField from './DateField';
import Field from './Field';
import FormPage from './FormPage';

export default function ProjectForm({ project, buttonTitle, onSave }) {
  const [title, setTitle] = useState(project?.title ?? '');
  const [description, setDescription] = useState(project?.description ?? '');
  const [deadline, setDeadline] = useState(formatDate(project?.deadline));
  const { submit, busy, message, fields } = useSubmit(onSave);

  const wrongDate = deadline.trim() !== '' && !parseDate(deadline);

  return (
    <FormPage message={message}>
      <Field label="Naziv" value={title} onChangeText={setTitle} maxLength={80} error={fields.title} />
      <Field
        label="Opis"
        value={description}
        onChangeText={setDescription}
        maxLength={1000}
        multiline
        error={fields.description}
      />
      <DateField
        label="Rok (nije obavezno)"
        value={deadline}
        onChangeText={setDeadline}
        error={wrongDate ? 'Upiši datum kao DD.MM.GGGG' : fields.deadline}
      />
      <Button
        title={buttonTitle}
        busy={busy}
        onPress={() => !wrongDate && submit({ title, description, deadline: parseDate(deadline) })}
      />
    </FormPage>
  );
}
