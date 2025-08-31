import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CounterCustomInput } from './counter-custom-input';

describe('CounterCustomInput', () => {
  let component: CounterCustomInput;
  let fixture: ComponentFixture<CounterCustomInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterCustomInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CounterCustomInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
