import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NEVER, Observable, of, throwError } from 'rxjs';
import { Category } from '../category';
import { CategoryService } from '../category-service';
import { CategoryList } from './category-list';

const beverages: Category = {
  CategoryID: 1,
  CategoryName: 'Beverages',
  Description: 'Soft drinks, coffees, teas, beers, and ales',
};

const apiNotReachable = throwError(() => new Error('API not reachable'));

function showCategoryList(getCategories: () => Observable<Category[]>) {
  TestBed.configureTestingModule({
    imports: [CategoryList],
    providers: [provideRouter([]), { provide: CategoryService, useValue: { getCategories } }],
  });
  const fixture = TestBed.createComponent(CategoryList);
  fixture.detectChanges();
  return fixture;
}

describe('CategoryList', () => {
  it('shows a loading message until the API answers', () => {
    const page: HTMLElement = showCategoryList(() => NEVER).nativeElement;

    expect(page.querySelector('[role="status"]')?.textContent).toContain('Loading categories');
  });

  it('shows the name and description of each category', async () => {
    const fixture = showCategoryList(() => of([beverages]));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    const categories = page.querySelectorAll('li');
    expect(categories).toHaveLength(1);
    expect(categories[0].querySelector('h2')?.textContent).toContain('Beverages');
    expect(categories[0].textContent).toContain('Soft drinks, coffees, teas, beers, and ales');
  });

  it('shows a placeholder when a category has no name', async () => {
    const fixture = showCategoryList(() =>
      of([{ CategoryID: 2, CategoryName: null, Description: null }]),
    );
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('h2')?.textContent).toContain('Unnamed category');
  });

  it('says so when there are no categories', async () => {
    const fixture = showCategoryList(() => of([]));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.textContent).toContain('No categories found.');
  });

  it('shows an error message when the API cannot be reached', async () => {
    const fixture = showCategoryList(() => apiNotReachable);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('[role="alert"]')?.textContent).toContain('could not be loaded');
  });

  it('loads the categories again when you press "Try again"', async () => {
    let apiAnswer: Observable<Category[]> = apiNotReachable;
    const fixture = showCategoryList(() => apiAnswer);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    apiAnswer = of([beverages]);
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('[role="alert"]')).toBeNull();
    expect(page.querySelectorAll('li')).toHaveLength(1);
  });
});
