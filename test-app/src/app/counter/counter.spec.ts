import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Counter } from './counter';
import { provideZonelessChangeDetection } from '@angular/core';

describe('Counter', () => {
  let component: Counter;
  let fixture: ComponentFixture<Counter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
      imports: [Counter],
    }).compileComponents();

    fixture = TestBed.createComponent(Counter);
    await fixture.whenStable();
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the counter to 0', () => {
    expect(component.count()).toEqual(0);
  });

  it('should increment the count when the + button is pressed', async () => {
    const header: HTMLElement = fixture.debugElement.nativeElement.querySelector('.counter__title');
    expect(component.count()).toEqual(0);
    expect(header.innerText).toEqual('Counter: 0');

    const button = fixture.debugElement.nativeElement.querySelector(
      '[data-test="increment-button"]'
    );
    button.click();
    await fixture.whenStable();

    expect(component.count()).toEqual(1);
    expect(header.innerText).toEqual('Counter: 1');
  });

  it('should decrement the count when the - button is pressed', async () => {
    component.setCount(4);
    await fixture.whenStable();

    const header: HTMLElement = fixture.debugElement.nativeElement.querySelector('.counter__title');
    expect(component.count()).toEqual(4);
    expect(header.innerText).toEqual('Counter: 4');

    const button = fixture.debugElement.nativeElement.querySelector(
      '[data-test="decrement-button"]'
    );
    button.click();
    await fixture.whenStable();

    expect(component.count()).toEqual(3);
    expect(header.innerText).toEqual('Counter: 3');
  });

  it('should not allow the count to go below 0 when the - button is pressed', async () => {
    const header: HTMLElement = fixture.debugElement.nativeElement.querySelector('.counter__title');

    const button = fixture.debugElement.nativeElement.querySelector(
      '[data-test="decrement-button"]'
    );
    button.click();
    await fixture.whenStable();

    expect(component.count()).toEqual(0);
    expect(header.innerText).toEqual('Counter: 0');
  });
});
