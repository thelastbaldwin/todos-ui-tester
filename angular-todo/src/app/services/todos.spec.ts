import { TestBed } from '@angular/core/testing';
import mockData from '../test/mocks/todos.mock';

import { Todos } from './todos';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideZonelessChangeDetection } from '@angular/core';

describe('Todos Service', () => {
  let service: Todos;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideZonelessChangeDetection(),
      ],
    });

    httpTesting = TestBed.inject(HttpTestingController);
    service = TestBed.inject(Todos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch todos', async () => {
    service.getTodos();
    const req = httpTesting.expectOne('https://jsonplaceholder.typicode.com/todos', 'fetch todos');
    req.flush(mockData);
    expect(service.todos()).toEqual(mockData);
  });

  it('should raise an error if the fetch fails', async () => {
    expect(() => {
      service.getTodos();
      const req = httpTesting.expectOne(
        'https://jsonplaceholder.typicode.com/todos',
        'fetch todos'
      );
      req.flush(null, { status: 404 });
    }).toThrow();
  });
});
