import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Todo as TodoType } from '../../models/todo.type';
import { provideZonelessChangeDetection } from '@angular/core';
import { Todo } from './todo';

describe('Todo', () => {
  let component: Todo;
  let fixture: ComponentFixture<Todo>;
  const defaultState: TodoType = {
    userId: 0,
    id: 0,
    title: 'foo',
    completed: false,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
      imports: [Todo],
    }).compileComponents();

    fixture = TestBed.createComponent(Todo);
    fixture.componentRef.setInput('todo', defaultState);
    await fixture.whenStable();
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all required fields and reflect internal state', async () => {
    const checkbox: HTMLInputElement = fixture.elementRef.nativeElement.querySelector(
      '[data-test="todo_checkbox"]'
    );
    const title = fixture.elementRef.nativeElement.querySelector('[data-test="todo_title"]');

    expect(title.innerText).toBe(defaultState.title);
    expect(checkbox.checked).toBe(false);

    const state = { ...defaultState };
    state.title = 'bar';
    state.completed = true;

    fixture.componentRef.setInput('todo', state);
    await fixture.whenStable();

    expect(title.innerText).toBe(state.title);
    expect(checkbox.checked).toBe(true);
  });

  it('should output the current todo input values when the checkbox is changed', async () => {
    const checkbox: HTMLInputElement = fixture.elementRef.nativeElement.querySelector(
      '[data-test="todo_checkbox"]'
    );

    let out: TodoType | undefined;
    component.todoOut.subscribe((t) => (out = t));

    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(out).toEqual(defaultState);
  });
});
