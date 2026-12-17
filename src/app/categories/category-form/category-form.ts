import { Component, Injector, afterNextRender, inject, signal } from '@angular/core';
import { FieldTree, FormField, FormRoot, form, maxLength, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { refusalReason } from '../../api';
import { CategoryService } from '../category-service';
import { NewCategory } from '../new-category';

const longestText = 255;

function emptyCategory(): NewCategory {
  return { CategoryName: '', Description: '' };
}

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-category-form',
  templateUrl: './category-form.html',
})
export class CategoryForm {
  private readonly categoryService = inject(CategoryService);
  private readonly injector = inject(Injector);

  protected readonly category = signal(emptyCategory());
  protected readonly savedCategoryId = signal<number | undefined>(undefined);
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

  protected showsError(field: FieldTree<string>): boolean {
    return field().touched() && field().invalid();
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
      const newId = await firstValueFrom(this.categoryService.createCategory(this.category()));
      this.savedCategoryId.set(newId);
      this.categoryForm().reset(emptyCategory());
    } catch (error) {
      this.showSaveError(error);
    }
  }

  private clearMessages() {
    this.savedCategoryId.set(undefined);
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
