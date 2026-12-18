import { INBOX_PROJECT } from '../project/project.const';
import { DEFAULT_TASK, Task } from '../tasks/task.model';
import { getTaktLists } from './takt-lists';

describe('Takt lists', () => {
  const task = (id: string, changes: Partial<Task> = {}): Task => ({
    ...DEFAULT_TASK,
    id,
    projectId: INBOX_PROJECT.id,
    ...changes,
  });

  it('keeps overdue work visible, respects the logical day and orders future tasks', () => {
    const overdue = task('late', { dueDay: '2026-10-18' });
    const night = task('night', { dueWithTime: new Date(2026, 9, 20, 1).getTime() });
    const next = task('next', { dueDay: '2026-10-20' });
    const later = task('later', { dueDay: '2026-10-22' });
    const result = getTaktLists(
      [later, night, next, overdue],
      '2026-10-19',
      2 * 60 * 60 * 1000,
    );
    expect(result.today).toEqual([overdue, night]);
    expect(result.planned).toEqual([next, later]);
  });

  it('keeps planned inbox entries and excludes subtasks, other projects and completed work from the inbox', () => {
    const item = task('item', { dueDay: '2026-10-19' });
    const done = task('done', { isDone: true, dueDay: '2026-10-19' });
    const result = getTaktLists(
      [
        item,
        done,
        task('sub', { parentId: item.id }),
        task('elsewhere', { projectId: 'other' }),
      ],
      '2026-10-19',
      0,
    );
    expect(result.today).toEqual([item]);
    expect(result.inbox).toEqual([item]);
    expect(result.done).toEqual([done]);
  });
});
