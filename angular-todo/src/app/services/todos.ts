import { Injectable, inject, signal } from '@angular/core';
import { Todo } from '../models/todo.type';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Todos {
  http = inject(HttpClient);
  todos = signal<Todo[]>([]);

  getTodos() {
    const url = 'https://jsonplaceholder.typicode.com/todos';
    return this.http
      .get<Todo[]>(url)
      .pipe(
        catchError((err) => {
          console.log(err);
          throw err;
        })
      )
      .subscribe((resp) => this.todos.set(resp));
  }
}
