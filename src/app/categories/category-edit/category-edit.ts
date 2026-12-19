import { Component, Injector, afterNextRender, inject, signal } from '@angular/core';
import { FieldTree, FormField, FormRoot, form, maxLength, required } from '@angular/forms/signals';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { refusalReason } from '../../api';
import { CategoryService } from '../category-service';
import { NewCategory } from '../new-category';

const longestText = 255;

@Component({
  imports: [FormField, FormRoot, RouterLink],
  selector: 'app-category-edit',
  templateUrl: './category-edit.html',
})
export class CategoryEdit {
  private readonly categoryService = inject(CategoryService);
  private readonly injector = inject(Injector);
  protected readonly id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  protected readonly category = signal<NewCategory>({ CategoryName: '', Description: '' });
  protected readonly loaded = signal(false);
  protected readonly notFound = signal(false);
  protected readonly saved = signal(false);
  protected readonly refusal = signal<string | undefined>(undefined);
  protected readonly saveFailed = signal(false);

  protected readonly categoryForm = form(
    this.category,
    (field) => {
      required(field.CategoryName, { message: 'Enter the name of the category.' });
      maxLength(field.CategoryName, longestText, {
        message: `The name can have at most ${longestText} characters.`,
      });
      maxLength(field.Description, longestText, {
        message: `The description can have at most ${longestText} characters.`,
      });
    },
    {
      submission: {
        action: () => this.saveCategory(),
        onInvalid: () => this.focusFirstInvalidFieldAfterRender(),
      },
    },
  );

  constructor() {
    this.loadCategory();
  }

  protected showsError(field: FieldTree<string>): boolean {
    return field().touched() && field().invalid();
  }

  private async loadCategory() {
    const category = await firstValueFrom(this.categoryService.getCategory(this.id));
    if (category === undefined) {
      this.notFound.set(true);
      return;
    }
    this.category.set({
      CategoryName: category.CategoryName ?? '',
      Description: category.Description ?? '',
    });
    this.loaded.set(true);
  }

  private focusFirstInvalidFieldAfterRender() {
    afterNextRender(
      () => {
        const firstError = this.categoryForm().errorSummary()[0];
        firstError?.fieldTree().focusBoundControl();
      },
      { injector: this.injector },
    );
  }

  private async saveCategory() {
    this.clearMessages();
    try {
      await firstValueFrom(this.categoryService.updateCategory(this.id, this.category()));
      this.saved.set(true);
    } catch (error) {
      this.showSaveError(error);
    }
  }

  private clearMessages() {
    this.saved.set(false);
    this.refusal.set(undefined);
    this.saveFailed.set(false);
  }

  private showSaveError(error: unknown) {
    const reason = refusalReason(error);
    if (reason) {
      this.refusal.set(reason);
      return;
    }
    this.saveFailed.set(true);
  }
}
