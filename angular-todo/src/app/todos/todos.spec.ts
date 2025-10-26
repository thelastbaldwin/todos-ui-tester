import { ComponentFixture, TestBed } from '@angular/core/testing';
import mockData from '../test/mocks/todos.mock';
import { Todos } from './todos';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

describe('Todos', () => {
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideZonelessChangeDetection(),
      ],
      imports: [Todos],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
  });

  describe('loaded tasks', () => {
    let component: Todos;
    let fixture: ComponentFixture<Todos>;
    let list: HTMLUListElement;

    beforeEach(async () => {
      fixture = TestBed.createComponent(Todos);
      component = fixture.componentInstance;
      await fixture.whenStable();
      const req = httpTesting.expectOne(
        'https://jsonplaceholder.typicode.com/todos',
        'fetch todos'
      );
      req.flush(mockData);
      await fixture.whenStable();
      list = fixture.elementRef.nativeElement.querySelector('.todos__list');
    });

    it('should create and list all tasks', async () => {
      // implicit check for 'all' category
      expect(list.children.length).toEqual(mockData.length);
    });

    it('should filter by completed', async () => {
      const completedLi: HTMLLIElement = fixture.elementRef.nativeElement.querySelector(
        '[data-test="todos_category-completed"]'
      );
      completedLi.click();
      await fixture.whenStable();
      expect(list.children.length).toEqual(1);
    });

    it('should filter by active', async () => {
      const completedLi: HTMLLIElement = fixture.elementRef.nativeElement.querySelector(
        '[data-test="todos_category-active"]'
      );
      completedLi.click();
      await fixture.whenStable();
      expect(list.children.length).toEqual(3);
    });

    it('should filter by search term', async () => {
      const search: HTMLInputElement = fixture.elementRef.nativeElement.querySelector(
        '[data-test="todos_search-input"]'
      );
      search.value = 'delectus';
      search.dispatchEvent(new Event('input'));
      await fixture.whenStable();

      expect(list.children.length).toEqual(1);
    });

    it('should filter active by search term', async () => {
      const completedLi: HTMLLIElement = fixture.elementRef.nativeElement.querySelector(
        '[data-test="todos_category-active"]'
      );
      const search: HTMLInputElement = fixture.elementRef.nativeElement.querySelector(
        '[data-test="todos_search-input"]'
      );

      search.value = 'fugiat';
      completedLi.click();
      search.dispatchEvent(new Event('input'));
      await fixture.whenStable();

      expect(list.children.length).toEqual(1);
    });

    it('should filter completed by search term', async () => {
      const completedLi: HTMLLIElement = fixture.elementRef.nativeElement.querySelector(
        '[data-test="todos_category-completed"]'
      );
      const search: HTMLInputElement = fixture.elementRef.nativeElement.querySelector(
        '[data-test="todos_search-input"]'
      );

      search.value = 'porro';
      completedLi.click();
      search.dispatchEvent(new Event('input'));
      await fixture.whenStable();

      expect(list.children.length).toEqual(1);
    });
  });
});
