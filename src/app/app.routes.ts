import { Routes } from '@angular/router';
import { HikeList } from './features/hikes/pages/hike-list/hike-list';
import { HikeDetails } from './features/hikes/pages/hike-details/hike-details';
import { HikeForm } from './features/hikes/pages/hike-form/hike-form';

export const routes: Routes = [
  {
    path: 'hikes',
    component: HikeList
  },
  {
    path: 'hikes/new',
    component: HikeForm
  },
  {
    path: 'hikes/:id',
    component: HikeDetails
  },
  {
    path: 'hikes/:id/edit',
    component: HikeForm
  }
];