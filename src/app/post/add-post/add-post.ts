import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/app.state';
import { Post } from '../../models/post.model';
import { addPost } from '../state/post.action';

@Component({
  standalone: true,
  selector: 'app-add-post',
  imports: [ReactiveFormsModule],
  templateUrl: './add-post.html',
  styleUrl: './add-post.css',
})
export class AddPost implements OnInit {
  postForm!: FormGroup;
  private store = inject(Store<AppState>);

  ngOnInit(): void {
    this.postForm = new FormGroup({
      title: new FormControl(null, [Validators.required, Validators.minLength(7)]),
      description: new FormControl(null, [Validators.required, Validators.minLength(12)]),
    });
  }

  onAddPost() {
    console.log(this.postForm.value);
    const post: Post = {
      title: this.postForm.value.title,
      description: this.postForm.value.description,
    };
    this.store.dispatch(addPost({ post }));
  }
}
