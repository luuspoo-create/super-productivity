import { Task } from '../tasks/task.model';
import { getDbDateStrWithOffset } from '../../util/get-db-date-str';
import { INBOX_PROJECT } from '../project/project.const';

export const getTaktLists = (
  tasks: readonly Task[],
  today: string,
  offset: number,
): Record<'today' | 'planned' | 'inbox' | 'done', Task[]> => {
  const lists = {
    today: [] as Task[],
    planned: [] as Task[],
    inbox: [] as Task[],
    done: [] as Task[],
  };
  const day = (t: Task): string =>
    t.dueWithTime != null
      ? getDbDateStrWithOffset(t.dueWithTime, offset)
      : t.dueDay || '';
  for (const task of tasks) {
    if (task.isDone) {
      lists.done.push(task);
      continue;
    }
    const due = day(task);
    if (due) {
      (due <= today ? lists.today : lists.planned).push(task);
    }
    if (!task.parentId && task.projectId === INBOX_PROJECT.id) lists.inbox.push(task);
  }
  const byDate = (a: Task, b: Task): number =>
    day(a).localeCompare(day(b)) || (a.dueWithTime ?? 0) - (b.dueWithTime ?? 0);
  lists.today.sort(byDate);
  lists.planned.sort(byDate);
  lists.done.sort((a, b) => (b.doneOn ?? 0) - (a.doneOn ?? 0));
  return lists;
};
