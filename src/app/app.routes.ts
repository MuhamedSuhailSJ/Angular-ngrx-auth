import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AUTH_ROUTE } from './auth/auth.routes';
import { authReducer } from './auth/state/auth.reducer';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { AuthEffect } from './auth/state/auth.effects';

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
    providers: [provideState({ name: 'auth', reducer: authReducer }), provideEffects([AuthEffect])],
  },
];
