import { Routes } from '@angular/router';
import { PostList } from './post-list/post-list';
import { AddPost } from './add-post/add-post';
import { EditPost } from './edit-post/edit-post';
import { provideState, provideStore } from '@ngrx/store';
import { postReducer } from './state/post.reducer';
import { appReducer } from '../store/app.state';
import { postInitialState } from './state/post.state';

export const POST_ROUTES: Routes = [
  {
    path: '',
    component: PostList,
    children: [
      { path: 'add', component: AddPost },
      { path: 'edit/:id', component: EditPost },
    ],
    providers: [
      provideState({name:"posts",reducer:postReducer})
    ]
  },
];
