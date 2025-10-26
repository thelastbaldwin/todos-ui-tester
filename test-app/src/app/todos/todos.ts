import { Component, inject, OnInit, signal } from '@angular/core';
import { Todos as TodosService } from '../services/todos';
import { Todo } from '../components/todo/todo';
import { Todo as TodoType } from '../models/todo.type';
import { FormsModule } from '@angular/forms';
import { FilterTodosPipe } from '../pipes/filter-todos-pipe';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-todos',
  imports: [Todo, FormsModule, FilterTodosPipe, NgClass],
  templateUrl: './todos.html',
  styleUrl: './todos.scss',
})
export class Todos implements OnInit {
  todosService = inject(TodosService);
  todos = this.todosService.todos;
  searchTerm = signal('');
  category = signal('all');

  ngOnInit(): void {
    try {
      this.todosService.getTodos();
    } catch (e) {}
  }

  handleCategorySelection(selection: string) {
    this.category.set(selection);
  }

  updateTodo({ id: todoId }: TodoType) {
    this.todos.update((todos) =>
      todos.map((t) => {
        if (t.id == todoId) {
          return {
            ...t,
            completed: !t.completed,
          };
        }
        return t;
      })
    );
  }
}
