import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { Category } from './category';
import { CategoryService } from './category-service';

const beverages: Category = {
  CategoryID: 1,
  CategoryName: 'Beverages',
  Description: 'Soft drinks, coffees, teas, beers, and ales',
};

describe('CategoryService', () => {
  it('loads all categories from GET /api/categories', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    const service = TestBed.inject(CategoryService);
    const api = TestBed.inject(HttpTestingController);

    const categories = firstValueFrom(service.getCategories());
    const request = api.expectOne('/api/categories');

    expect(request.request.method).toBe('GET');
    request.flush([beverages]);

    expect(await categories).toEqual([beverages]);
    api.verify();
  });

  it('saves a category with POST /api/categories and returns its new ID', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const service = TestBed.inject(CategoryService);
    const api = TestBed.inject(HttpTestingController);

    const newId = firstValueFrom(
      service.createCategory({ CategoryName: 'Frozen Food', Description: 'Ice cream and more' }),
    );
    const request = api.expectOne('/api/categories');
    request.flush({ affectedRows: 1, insertId: 9 });

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      CategoryName: 'Frozen Food',
      Description: 'Ice cream and more',
    });
    expect(await newId).toBe(9);
  });

  it('loads one category from GET /api/categories/:id', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const service = TestBed.inject(CategoryService);
    const api = TestBed.inject(HttpTestingController);

    const category = firstValueFrom(service.getCategory(1));
    const request = api.expectOne('/api/categories/1');

    expect(request.request.method).toBe('GET');
    request.flush([beverages]);

    expect(await category).toEqual(beverages);
  });

  it('changes a category with PATCH /api/categories/:id', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const service = TestBed.inject(CategoryService);
    const api = TestBed.inject(HttpTestingController);

    const changed = firstValueFrom(
      service.updateCategory(1, { CategoryName: 'Drinks', Description: 'Coffee and tea' }),
    );
    const request = api.expectOne('/api/categories/1');
    request.flush({ affectedRows: 1 });

    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({
      CategoryName: 'Drinks',
      Description: 'Coffee and tea',
    });
    expect(await changed).toBe(1);
  });
});
