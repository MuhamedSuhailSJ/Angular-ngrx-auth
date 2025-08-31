import { createReducer, on } from '@ngrx/store';
import { postInitialState, postsState } from './post.state';
import { addPost, deletePost, editPost } from './post.action';

const _postReduce = createReducer(
  postInitialState,
  on(addPost, (state, action: any) => {
    return {
      ...state,
      post: [...state.posts, { id: state.posts.length + 1, ...action.post }],
    };
  }),
  on(editPost, (state, action) => {
    console.log(action.post);
    const updatedPost = state.posts.map((postItem) => {
      return action.post.id === postItem.id ? action.post : postItem;
    });
    console.log(updatedPost);
    return {
      ...state,
      post: updatedPost,
    };
  }),
  on(deletePost, (state, { id }) => {
    const deletedUpdatedPost = state.posts.filter((item) => {
      return item.id !== id;
    });
    return {
      ...state,
      post: deletedUpdatedPost,
    };
  })
);

export function postReducer(state: any, action: any) {
  return _postReduce(state, action);
}
