import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { counterState } from '../state/counter.state';
import { customCount } from '../state/counter.action';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-counter-custom-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './counter-custom-input.html',
  styleUrl: './counter-custom-input.css',
})
export class CounterCustomInput {
  value!: number;
  private store = inject(Store<{ counter: counterState }>);

  onAdd() {
    console.log(this.value);
    this.store.dispatch(customCount({ value: this.value }));
  }
}
