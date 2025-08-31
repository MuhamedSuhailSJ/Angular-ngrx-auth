import { Component, inject, Input, input, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { counterState } from '../state/counter.state';
import { Observable, Subscription } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-counter-output',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './counter-output.html',
  styleUrl: './counter-output.css',
})
export class CounterOutput implements OnInit {
  counter!: number;
  counter$!: Observable<{ counter: number }>;
  counterSubscription!: Subscription;
  private store = inject(Store<{ counter: counterState }>);

  ngOnInit(): void {
    this.counter$ = this.store.select('counter');
    console.log(this.counter$);
  }
}
