import { createReducer } from "@ngrx/store"
import { authIntitalState } from "./auth.state"

const _authReducer = createReducer(authIntitalState)

export function authReducer(state: any, action: any) {
    return _authReducer(state,action)
}