import { FilterTodosPipe } from './filter-todos-pipe';
import mockData from '../test/mocks/todos.mock';

describe('FilterTodosPipe', () => {
  let pipe: FilterTodosPipe;

  beforeAll(() => {
    pipe = new FilterTodosPipe();
  });

  it('filters by search term', () => {
    const res = pipe.transform(mockData, { searchTerm: 'delectus' });
    expect(res.length).toEqual(1);
  });

  it('filters by category', () => {
    const active = pipe.transform(mockData, { searchTerm: '', category: 'active' });
    const completed = pipe.transform(mockData, { searchTerm: '', category: 'completed' });

    expect(active.length).toEqual(3);
    expect(completed.length).toEqual(1);
  });

  it('filters by search term and category', () => {
    const res = pipe.transform(mockData, { searchTerm: 'et', category: 'active' });
    expect(res.length).toEqual(1);
  });
});
