import { Post } from '../../models/post.model';

export interface postsState {
  posts: Post[];
}

export const postInitialState: postsState = {
  posts: [
    { id: '1', title: 'Sample Tile', description: 'Sample Description' },
    { id: '3', title: 'Sample Tile', description: 'Sample Description' },
    { id: '2', title: 'Sample Tile', description: 'Sample Description' },
  ],
};
