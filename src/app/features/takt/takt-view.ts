import { inject } from '@angular/core';
import { isActive, Router } from '@angular/router';
import { TODAY_TAG } from '../tag/tag.const';

export const injectTaktView = (): ReturnType<typeof isActive> =>
  isActive(`/tag/${TODAY_TAG.id}/tasks`, inject(Router), {
    paths: 'exact',
    queryParams: 'exact',
  });
