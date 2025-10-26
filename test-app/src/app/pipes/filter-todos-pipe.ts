import { Pipe, PipeTransform } from '@angular/core';
import { Todo } from '../models/todo.type';

@Pipe({
  name: 'filterTodos',
})
export class FilterTodosPipe implements PipeTransform {
  transform(
    todos: Todo[],
    { searchTerm, category }: { searchTerm: string; category?: string }
  ): Todo[] {
    if (!searchTerm && !category) {
      return todos;
    }
    let result = todos;
    if (category && category !== 'all') {
      const completed = category == 'completed';
      result = todos.filter((t) => t.completed === completed);
    }
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(lowerSearch));
    }
    return result;
  }
}
