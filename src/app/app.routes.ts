import { Routes } from '@angular/router';
import { HikeList } from './features/hikes/pages/hike-list/hike-list';
import { HikeDetails } from './features/hikes/pages/hike-details/hike-details';

export const routes: Routes = [
  {
    path: '',
    component: HikeList
  },
  {
    path: 'hikes/:id',
    component: HikeDetails
  }
];