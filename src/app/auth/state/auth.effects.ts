import { createComponent, inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { loginStart, loginSucess } from './auth.action';
import { exhaustMap, map, pipe } from 'rxjs';
import { AuthService } from '../../service/auth.service';

@Injectable()
export class AuthEffect {
  private action$ = inject(Actions);
  private authService = inject(AuthService);

  login$ = createEffect((): any => {
    return this.action$.pipe(
      ofType(loginStart),
      exhaustMap((action) => {
        return this.authService.login(action.email, action.password).pipe(
          map((data) => {
            return loginSucess();
          })
        );
      })
    );
  });
}
