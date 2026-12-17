import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL, CreateResult } from '../api';
import { Category } from './category';
import { NewCategory } from './new-category';

@Service()
export class CategoryService {
  private readonly http = inject(HttpClient);

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${API_BASE_URL}/categories`);
  }

  createCategory(category: NewCategory): Observable<number> {
    return this.http
      .post<CreateResult>(`${API_BASE_URL}/categories`, category)
      .pipe(map((result) => result.insertId));
  }
}
