import { Component, inject, OnInit } from '@angular/core';
import { Observable, pipe } from 'rxjs';
import { Post } from '../../models/post.model';
import { appReducer, AppState } from '../../store/app.state';
import { Store } from '@ngrx/store';
import { getPost } from '../state/post.selector';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { deletePost } from '../state/post.action';

@Component({
  standalone: true,
  selector: 'app-post-list',
  imports: [AsyncPipe, JsonPipe, RouterLink, RouterOutlet],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList implements OnInit {
  post!: Observable<Post[]>;
  private Store = inject(Store<AppState>);

  ngOnInit(): void {
    this.post = this.Store.select(getPost);
  }

  onDelete(id: string) {
    if (confirm('Are you sure to delete')) {
      this.Store.dispatch(deletePost({ id }));
    }
  }
}
