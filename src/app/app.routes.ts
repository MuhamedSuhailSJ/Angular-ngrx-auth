import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'counter',
    loadChildren: () => import('./counter/counter.routes').then((m) => m.COUNTER_ROUTES),
  },
  {
    path: 'postlist',
    loadChildren: () => import('./post/post.routes').then((m) => m.POST_ROUTES),
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes').then((m) => m.AUTH_ROUTE),
  },
];
