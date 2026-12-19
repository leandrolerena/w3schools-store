import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { Observable, of } from 'rxjs';
import { Category } from '../category';
import { CategoryService } from '../category-service';
import { NewCategory } from '../new-category';
import { CategoryEdit } from './category-edit';

const beverages: Category = {
  CategoryID: 1,
  CategoryName: 'Beverages',
  Description: 'Soft drinks, coffees, teas, beers, and ales',
};

async function showCategoryEdit(
  getCategory: (id: number) => Observable<Category | undefined>,
  updateCategory: (id: number, category: NewCategory) => Observable<number> = () => of(1),
) {
  TestBed.configureTestingModule({
    imports: [CategoryEdit],
    providers: [
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap({ id: '1' }) } },
      },
      { provide: CategoryService, useValue: { getCategory, updateCategory } },
    ],
  });
  const fixture = TestBed.createComponent(CategoryEdit);
  await fixture.whenStable();
  return fixture;
}

function typeInto(page: HTMLElement, selector: string, text: string) {
  const input = page.querySelector(selector) as HTMLInputElement;
  input.value = text;
  input.dispatchEvent(new Event('input'));
}

describe('CategoryEdit', () => {
  it('loads the category with the ID from the address into the form', async () => {
    let loadedId: number | undefined;
    const fixture = await showCategoryEdit((id) => {
      loadedId = id;
      return of(beverages);
    });
    const page: HTMLElement = fixture.nativeElement;

    expect(loadedId).toBe(1);
    expect(page.querySelector<HTMLInputElement>('#category-name')?.value).toBe('Beverages');
    expect(page.querySelector<HTMLInputElement>('#category-description')?.value).toBe(
      'Soft drinks, coffees, teas, beers, and ales',
    );
  });

  it('shows a message instead of the form when the category does not exist', async () => {
    const fixture = await showCategoryEdit(() => of(undefined));
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('[role="alert"]')?.textContent).toContain('does not exist');
    expect(page.querySelector('form')).toBeNull();
  });

  it('saves the changes for this ID and says so', async () => {
    let sentId: number | undefined;
    let sentCategory: NewCategory | undefined;
    const fixture = await showCategoryEdit(
      () => of(beverages),
      (id, category) => {
        sentId = id;
        sentCategory = category;
        return of(1);
      },
    );
    const page: HTMLElement = fixture.nativeElement;

    typeInto(page, '#category-name', 'Drinks');
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(sentId).toBe(1);
    expect(sentCategory).toEqual({
      CategoryName: 'Drinks',
      Description: 'Soft drinks, coffees, teas, beers, and ales',
    });
    expect(page.querySelector('[role="status"]')?.textContent).toContain('saved');
  });

  it('points out an empty name and sends nothing', async () => {
    let sentCategory: NewCategory | undefined;
    const fixture = await showCategoryEdit(
      () => of(beverages),
      (_id, category) => {
        sentCategory = category;
        return of(1);
      },
    );
    const page: HTMLElement = fixture.nativeElement;

    typeInto(page, '#category-name', '');
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('#category-name-error')?.textContent).toContain('Enter the name');
    expect(sentCategory).toBeUndefined();
  });
});
