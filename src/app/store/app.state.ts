import { counterReducer } from '../counter/state/counter.reducer';
import { counterState } from '../counter/state/counter.state';
import { postReducer } from '../post/state/post.reducer';
import { postsState } from '../post/state/post.state';

export interface AppState {
  counter: counterState;
  post: postsState;
}

export const appReducer = {
  counter: counterReducer,
  post: postReducer,
};
