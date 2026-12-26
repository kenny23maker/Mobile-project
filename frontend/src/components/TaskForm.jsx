import { useState } from 'react';
import { useSubmit } from '@/hooks/useSubmit';
import { formatDate, parseDate } from '@/utils/dates';
import { PRIORITIES } from '@/utils/tasks';
import Button from './Button';
import Choice from './Choice';
import DateField from './DateField';
import Field from './Field';
import FormPage from './FormPage';

export default function TaskForm({ task, members, buttonTitle, onSave }) {
  const [title, setTitle] = useState(task?.title ?? '');
  const [details, setDetails] = useState(task?.details ?? '');
  const [priority, setPriority] = useState(task?.priority ?? 2);
  const [dueDate, setDueDate] = useState(formatDate(task?.due_date));
  const [assigneeId, setAssigneeId] = useState(task?.assignee_id ?? null);
  const { submit, busy, message, fields } = useSubmit(onSave);

  const wrongDate = dueDate.trim() !== '' && !parseDate(dueDate);
  const people = [
    { value: null, label: 'Niko' },
    ...members.map((member) => ({ value: member.id, label: member.full_name })),
  ];

  function save() {
    if (wrongDate) return;
    submit({
      title,
      details,
      priority,
      status: task?.status ?? 'todo',
      due_date: parseDate(dueDate),
      assignee_id: assigneeId,
    });
  }

  return (
    <FormPage message={message}>
      <Field label="Naslov" value={title} onChangeText={setTitle} maxLength={120} error={fields.title} />
      <Field
        label="Detalji"
        value={details}
        onChangeText={setDetails}
        maxLength={2000}
        multiline
        error={fields.details}
      />
      <Choice label="Prioritet" options={PRIORITIES} value={priority} onChange={setPriority} />
      <Choice label="Ko radi" options={people} value={assigneeId} onChange={setAssigneeId} />
      <DateField
        label="Rok (nije obavezno)"
        value={dueDate}
        onChangeText={setDueDate}
        error={wrongDate ? 'Upiši datum kao DD.MM.GGGG' : fields.due_date}
      />
      <Button title={buttonTitle} busy={busy} onPress={save} />
    </FormPage>
  );
}
