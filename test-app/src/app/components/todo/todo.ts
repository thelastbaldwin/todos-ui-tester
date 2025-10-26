import { Component, input, output } from '@angular/core';
import { Todo as TodoType } from '../../models/todo.type';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.scss',
})
export class Todo {
  todo = input.required<TodoType>();
  todoOut = output<TodoType>();

  handleClick(t: TodoType) {
    this.todoOut.emit(t);
  }
}
