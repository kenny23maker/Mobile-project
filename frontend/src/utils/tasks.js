import { daysFromNow } from './dates';

export const STATUSES = [
  { value: 'todo', label: 'Čeka' },
  { value: 'doing', label: 'U toku' },
  { value: 'done', label: 'Gotovo' },
];

export const PRIORITIES = [
  { value: 1, label: 'Nizak' },
  { value: 2, label: 'Srednji' },
  { value: 3, label: 'Visok' },
];

export const isLate = (task) =>
  Boolean(task.due_date) && task.status !== 'done' && task.due_date < daysFromNow(0);

export function groupByDeadline(tasks) {
  const today = daysFromNow(0);
  const nextWeek = daysFromNow(7);
  const groups = [
    { title: 'Kasni', data: [] },
    { title: 'Danas', data: [] },
    { title: 'Narednih 7 dana', data: [] },
    { title: 'Kasnije', data: [] },
    { title: 'Bez roka', data: [] },
  ];

  for (const task of tasks) {
    const due = task.due_date;
    let index = 3;
    if (!due) index = 4;
    else if (due < today) index = 0;
    else if (due === today) index = 1;
    else if (due <= nextWeek) index = 2;
    groups[index].data.push(task);
  }
  return groups.filter((group) => group.data.length > 0);
}
