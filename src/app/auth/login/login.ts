import { JsonPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { AppState } from '../../store/app.state';
import { Store } from '@ngrx/store';
import { loginStart } from '../state/auth.action';

@Component({
  selector: 'app-login',
  imports: [JsonPipe],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  private Store = inject(Store<AppState>);
  loginDetail = {
    username: 'muhamed',
    password: 'something',
  };

  ngOnInit(): void {}

  onLogin() {
    const email = this.loginDetail.username;
    const password = this.loginDetail.password;
    this.Store.dispatch(loginStart({ email, password }));
  }
}
