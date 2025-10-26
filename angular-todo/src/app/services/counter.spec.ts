import { TestBed } from '@angular/core/testing';

import { Counter } from './counter';
import { provideZonelessChangeDetection } from '@angular/core';

describe('Counter Service', () => {
  let service: Counter;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
    service = TestBed.inject(Counter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initially have a count of 0', () => {
    expect(service.count()).toEqual(0);
  });

  it('should set the count to any positive value', () => {
    [1, 5, 6, 8, 291].forEach((n) => {
      service.setCount(n);
      expect(service.count()).toEqual(n);
    });
  });

  it('should floor the value of the count to 0', () => {
    service.setCount(-5);
    expect(service.count()).toEqual(0);
  });
});
