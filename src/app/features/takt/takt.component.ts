import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { DateService } from '../../core/date/date.service';
import { LanguageService } from '../../core/language/language.service';
import {
  selectStartOfNextDayDiffMs,
  selectTodayStr,
} from '../../root-store/app-state/app-state.selectors';
import { T } from '../../t.const';
import { DialogConfirmComponent } from '../../ui/dialog-confirm/dialog-confirm.component';
import { getDbDateStr } from '../../util/get-db-date-str';
import { SETTINGS_SYNC_BACKUP_TAB_INDEX } from '../config/settings-search.util';
import { DialogScheduleTaskComponent } from '../planner/dialog-schedule-task/dialog-schedule-task.component';
import { INBOX_PROJECT } from '../project/project.const';
import { selectUnarchivedVisibleProjects } from '../project/store/project.selectors';
import { selectAllTasksInActiveProjects } from '../tasks/store/task.selectors';
import { Task } from '../tasks/task.model';
import { TaskService } from '../tasks/task.service';
import { getTaskDeleteConfirmData } from '../tasks/util/get-task-delete-confirm';
import { getTaktLists } from './takt-lists';

@Component({
  selector: 'takt-home',
  imports: [TranslatePipe, MatIcon, RouterLink],
  templateUrl: './takt.component.html',
  styleUrl: './takt.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaktComponent {
  private readonly _store = inject(Store);
  private readonly _tasks = inject(TaskService);
  private readonly _dates = inject(DateService);
  private readonly _dialog = inject(MatDialog);
  private readonly _locale = inject(LanguageService).currentLanguage;
  private readonly _all = this._store.selectSignal(selectAllTasksInActiveProjects);
  private readonly _offset = this._store.selectSignal(selectStartOfNextDayDiffMs);
  readonly today = this._store.selectSignal(selectTodayStr);
  readonly lists = computed(() =>
    getTaktLists(this._all(), this.today(), this._offset()),
  );
  readonly T = T;
  readonly syncTab = SETTINGS_SYNC_BACKUP_TAB_INDEX;
  readonly inbox = INBOX_PROJECT.id;
  readonly projects = this._store.selectSignal(selectUnarchivedVisibleProjects);
  readonly tabs = [
    { id: 'today', label: T.G.TODAY, icon: 'wb_sunny' },
    { id: 'inbox', label: T.G.INBOX_PROJECT_TITLE, icon: 'inbox' },
    {
      id: 'planned',
      label: T.F.TASK.D_REMINDER_VIEW.DUE_SECTION,
      icon: 'calendar_month',
    },
    { id: 'done', label: T.F.BOARDS.DEFAULT.DONE, icon: 'task_alt' },
  ] as const;
  readonly tab = signal<(typeof this.tabs)[number]>(this.tabs[0]);
  readonly editId = signal<string | null>(null);
  readonly project = signal(INBOX_PROJECT.id);
  readonly dateTitle = computed(() =>
    new Date(this.today() + 'T12:00:00').toLocaleDateString(this._locale(), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }),
  );
  readonly visible = computed(() => this.lists()[this.tab().id]);

  add(input: HTMLInputElement): void {
    const title = input.value.trim();
    if (!title) return;
    const view = this.tab().id;
    const dueDay =
      view === 'planned'
        ? getDbDateStr(new Date(this._dates.getLogicalTomorrowMs()))
        : view === 'today'
          ? this.today()
          : undefined;
    this._tasks.add(
      title,
      false,
      { projectId: view === 'inbox' ? this.inbox : this.project(), dueDay },
      true,
    );
    input.value = '';
    input.focus();
  }

  toggle(task: Task): void {
    this.editId.set(null);
    if (task.isDone) this._tasks.setUnDone(task.id);
    else this._tasks.setDone(task.id);
  }

  save(task: Task, title: string, notes: string): void {
    if (!title.trim()) return;
    this._tasks.update(task.id, { title: title.trim(), notes }, true);
    this.editId.set(null);
  }

  schedule(task: Task): void {
    this._dialog.open(DialogScheduleTaskComponent, { autoFocus: false, data: { task } });
  }

  async remove(task: Task): Promise<void> {
    const confirmed = await firstValueFrom(
      this._dialog
        .open(DialogConfirmComponent, { data: getTaskDeleteConfirmData(task) })
        .afterClosed(),
    );
    if (!confirmed) return;
    const current = await firstValueFrom(this._tasks.getByIdWithSubTaskData$(task.id));
    if (current) this._tasks.remove(current);
    this.editId.set(null);
  }

  dateLabel(task: Task): string {
    const when =
      task.dueWithTime != null
        ? new Date(task.dueWithTime)
        : task.dueDay
          ? new Date(task.dueDay + 'T12:00:00')
          : null;
    if (!when) return '';
    return when.toLocaleString(this._locale(), {
      day: 'numeric',
      month: 'short',
      ...(task.dueWithTime != null ? { hour: '2-digit', minute: '2-digit' } : {}),
    });
  }
}
