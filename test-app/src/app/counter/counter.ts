import { Component, inject } from '@angular/core';
import { Counter as CounterService } from '../services/counter';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  countService = inject(CounterService);

  count = this.countService.count;
  setCount = this.countService.setCount;
}
