import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { signInWithEmailAndPassword, Auth } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private auth = inject(Auth);

  login(login: string, password: string): any {
    return signInWithEmailAndPassword(this.auth, login, password);
  }
}
