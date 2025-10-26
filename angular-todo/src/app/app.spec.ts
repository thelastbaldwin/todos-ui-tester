import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    harness = await RouterTestingHarness.create();
    await fixture.whenStable();
  });

  it('should show the home page', async () => {
    await harness.navigateByUrl('');
    await fixture.whenStable();

    const app = fixture.componentInstance;
    expect(app).toBeTruthy();

    const message: HTMLParagraphElement | undefined | null =
      harness.routeNativeElement?.querySelector('[data-test="home_welcome-message"]');
    expect(message?.innerHTML).toBeTruthy();
  });

  it('should navigate to the counter page', async () => {
    await harness.navigateByUrl('');
    await fixture.whenStable();

    const counterLink: HTMLAnchorElement = fixture.elementRef.nativeElement.querySelector(
      '[data-test="app-header_counter-link"]'
    );
    counterLink.click();
    await fixture.whenStable();

    expect(harness.routeNativeElement?.tagName).toEqual('APP-COUNTER');
  });

  it('should navigate to todos page', async () => {
    await harness.navigateByUrl('');
    await fixture.whenStable();

    const todosLink: HTMLAnchorElement = fixture.elementRef.nativeElement.querySelector(
      '[data-test="app-header_todos-link"]'
    );
    todosLink.click();
    await fixture.whenStable();

    expect(harness.routeNativeElement?.tagName).toEqual('APP-TODOS');
  });
});
