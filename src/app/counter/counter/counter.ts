import { Component, OnInit } from '@angular/core';
import { CounterOutput } from '../counter-output/counter-output';
import { CounterButtons } from '../counter-buttons/counter-buttons';
import { CounterCustomInput } from '../counter-custom-input/counter-custom-input';

@Component({
  standalone: true,
  selector: 'app-counter',
  imports: [CounterOutput, CounterButtons, CounterCustomInput],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter implements OnInit {
  ngOnInit(): void {
    console.log('Counter Started');
  }
}
