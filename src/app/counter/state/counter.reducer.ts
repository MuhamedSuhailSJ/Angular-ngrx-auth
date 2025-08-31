import { createReducer, on } from '@ngrx/store';
import { initState } from './counter.state';
import { customCount, decrement, increment, reset } from './counter.action';

const _counterReducer = createReducer(
  initState,
  on(increment, (state) => {
    return {
      ...state,
      counter: state.counter + 1,
    };
  }),
  on(decrement, (state) => {
    return {
      ...state,
      counter: state.counter - 1,
    };
  }),
  on(reset, (state) => {
    return {
      ...state,
      counter: 0,
    };
  }),
  on(customCount, (state, action) => {
    console.log(action);
    return {
      ...state,
      counter: action.value,
    };
  })
);

export function counterReducer(state: any, action: any) {
  return _counterReducer(state, action);
}
