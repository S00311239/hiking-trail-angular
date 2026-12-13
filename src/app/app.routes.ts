import { Routes } from '@angular/router';
import { HikeList } from './features/hikes/pages/hike-list/hike-list';
import { HikeDetails } from './features/hikes/pages/hike-details/hike-details';
import { HikeForm } from './features/hikes/pages/hike-form/hike-form';
import { Register } from './features/auth/pages/register/register';
import { LoginComponent } from './features/auth/pages/login/login';
import { authGuard } from './core/auth/auth-guard';

export const routes: Routes = [
  {
    path: 'hikes',
    component: HikeList
  },
  {
    path: 'hikes/new',
    component: HikeForm,
    canActivate: [authGuard]
  },
  {
    path: 'hikes/:id',
    component: HikeDetails
  },
  {
    path: 'hikes/:id/edit',
    component: HikeForm,
    canActivate: [authGuard]
  },
  {
      path: 'register',
      component: Register
  },
  {
      path: 'login',
      component: LoginComponent
  },

];