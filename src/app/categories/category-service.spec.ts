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
});
