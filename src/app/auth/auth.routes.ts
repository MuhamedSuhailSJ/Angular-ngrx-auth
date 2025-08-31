import { Routes } from '@angular/router';
import { Login } from './login/login';
import { provideState } from '@ngrx/store';
import { authReducer } from './state/auth.reducer';
import { provideEffects } from '@ngrx/effects';
import { AuthEffect } from './state/auth.effects';

export const AUTH_ROUTE: Routes = [
  {
    path: '',
    component: Login,
   
  },
];
