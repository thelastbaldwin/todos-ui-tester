import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Counter {
  count = signal(0);

  setCount = (ct: number) => {
    this.count.set(Math.max(0, ct));
  };
}
