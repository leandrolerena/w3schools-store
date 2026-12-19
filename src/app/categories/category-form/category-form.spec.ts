import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { CategoryService } from '../category-service';
import { NewCategory } from '../new-category';
import { CategoryForm } from './category-form';

const apiNotReachable = throwError(() => new Error('API not reachable'));
const apiRefuses = throwError(
  () => new HttpErrorResponse({ status: 400, error: { error: 'Data too long for column' } }),
);

function showCategoryForm(createCategory: (category: NewCategory) => Observable<number>) {
  TestBed.configureTestingModule({
    imports: [CategoryForm],
    providers: [{ provide: CategoryService, useValue: { createCategory } }],
  });
  const fixture = TestBed.createComponent(CategoryForm);
  fixture.detectChanges();
  return fixture;
}

function typeInto(page: HTMLElement, selector: string, text: string) {
  const input = page.querySelector(selector) as HTMLInputElement;
  input.value = text;
  input.dispatchEvent(new Event('input'));
}

function fillInFrozenFood(page: HTMLElement) {
  typeInto(page, '#category-name', 'Frozen Food');
  typeInto(page, '#category-description', 'Ice cream and more');
}

describe('CategoryForm', () => {
  it('points out an empty name, moves to it and sends nothing', async () => {
    let sentCategory: NewCategory | undefined;
    const fixture = showCategoryForm((category) => {
      sentCategory = category;
      return of(9);
    });
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('#category-name-error')?.textContent).toContain('Enter the name');
    expect(document.activeElement?.id).toBe('category-name');
    expect(sentCategory).toBeUndefined();
  });

  it('saves the category and shows its new number', async () => {
    let sentCategory: NewCategory | undefined;
    const fixture = showCategoryForm((category) => {
      sentCategory = category;
      return of(9);
    });
    const page: HTMLElement = fixture.nativeElement;

    fillInFrozenFood(page);
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(sentCategory).toEqual({
      CategoryName: 'Frozen Food',
      Description: 'Ice cream and more',
    });
    expect(page.querySelector('[role="status"]')?.textContent).toContain('no. 9');
    expect(page.querySelector<HTMLInputElement>('#category-name')?.value).toBe('');
  });

  it('saves a category without a description', async () => {
    let sentCategory: NewCategory | undefined;
    const fixture = showCategoryForm((category) => {
      sentCategory = category;
      return of(9);
    });
    const page: HTMLElement = fixture.nativeElement;

    typeInto(page, '#category-name', 'Frozen Food');
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(sentCategory).toEqual({ CategoryName: 'Frozen Food', Description: '' });
  });

  it('shows the reason when the REST API refuses the category', async () => {
    const fixture = showCategoryForm(() => apiRefuses);
    const page: HTMLElement = fixture.nativeElement;

    fillInFrozenFood(page);
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Data too long for column');
  });

  it('explains what to check when the REST API cannot be reached', async () => {
    const fixture = showCategoryForm(() => apiNotReachable);
    const page: HTMLElement = fixture.nativeElement;

    fillInFrozenFood(page);
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('[role="alert"]')?.textContent).toContain(
      'cannot reach the REST API',
    );
    expect(page.querySelector<HTMLInputElement>('#category-name')?.value).toBe('Frozen Food');
  });
});
