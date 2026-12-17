import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { CategoryService } from '../category-service';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.html',
})
export class CategoryList {
  private readonly categoryService = inject(CategoryService);

  protected readonly categories = rxResource({
    stream: () => this.categoryService.getCategories(),
  });
}
