import { createFeatureSelector, createSelector } from '@ngrx/store';
import { postsState } from './post.state';
import { Post } from '../../models/post.model';

const getPostState = createFeatureSelector<postsState>('posts');

export const getPost = createSelector(getPostState, (state) => {
  return state.posts;
});

export const getPostbyId = (id: string) =>
  createSelector(getPostState, (state) => {
    return state.posts.find((item: Post) => {
      return item.id === id;
    });
  });
