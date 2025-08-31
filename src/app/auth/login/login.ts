import { JsonPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [JsonPipe],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  password = {
    username: 'muhamed',
    password: 'something',
  };

  ngOnInit(): void {}
}
