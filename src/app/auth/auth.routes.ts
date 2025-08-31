import { Routes } from '@angular/router';
import { Login } from './login/login';
import { provideState } from '@ngrx/store';
import { authReducer } from './state/auth.reducer';
import { Auth_State_Name } from './state/auth.selector';

export const AUTH_ROUTE: Routes = [
  {
    path: '',
    component: Login,
    providers: [provideState({ name: Auth_State_Name, reducer: authReducer })],
  },
];
