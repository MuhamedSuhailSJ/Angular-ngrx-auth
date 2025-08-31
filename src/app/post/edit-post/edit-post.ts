import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/app.state';
import { Post } from '../../models/post.model';
import { getPostbyId } from '../state/post.selector';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { editPost } from '../state/post.action';
import { idLocale } from 'ngx-bootstrap/chronos';

@Component({
  standalone: true,
  selector: 'app-edit-post',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-post.html',
  styleUrl: './edit-post.css',
})
export class EditPost implements OnInit {
  postForm!: FormGroup;
  post!: Post;
  private request = inject(ActivatedRoute);
  private store = inject(Store<AppState>);

  ngOnInit(): void {
    this.postForm = new FormGroup({
      title: new FormControl(null, [Validators.required, Validators.minLength(7)]),
      description: new FormControl(null, [Validators.required, Validators.minLength(12)]),
    });

    this.request.paramMap.subscribe((params: ParamMap) => {
      const pageid = params.get('id');
      if (pageid !== null) {
        this.store.select(getPostbyId(pageid)).subscribe((itemData) => {
          this.post = itemData!;
        });
      }
    });
  }

  onUpdateForm() {
    if (!this.postForm.valid) {
      return;
    }

    const post: Post = {
      id: this.post.id,
      title: this.postForm.value.title,
      description: this.postForm.value.description,
    };

    this.store.dispatch(editPost({ post }));
  }
}
