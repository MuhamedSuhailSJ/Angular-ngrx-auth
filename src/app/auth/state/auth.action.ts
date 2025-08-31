import { createAction, props } from '@ngrx/store';

export const LOGIN_START = '[auth page] login Start';
export const LOGIN_SUCCESS = '[auth page] login Success';
export const LOGIN_FAILS = '[auth page] login Fails';

export const loginStart = createAction(LOGIN_START, props<{ email: string; password: string }>());

export const loginSucess = createAction(LOGIN_SUCCESS)
