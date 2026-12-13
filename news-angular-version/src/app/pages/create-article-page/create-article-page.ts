import { Component, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ArticleForm } from '../../forms/article-form/article-form';
import { ArticleInputRequest } from '../../models/article';
import { ArticleService } from '../../services/article-service';

@Component({
  selector: 'app-page-create-article',
  imports: [ArticleForm],
  templateUrl: './create-article-page.html',
})
export class CreateArticlePage {
  private readonly service = inject(ArticleService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly form = viewChild.required(ArticleForm);

  protected backToAdmin() {
    this.router.navigate(['/admin']);
  }

  onSave(value: ArticleInputRequest) {
    const article: ArticleInputRequest = { ...value };

    this.service.add(article).subscribe({
      next: () => {
        this.form().resetForm();
        this.snackBar
          .open('saved. create another article?', 'back to Admin Page', { duration: 6000 })
          .onAction()
          .subscribe(() => this.router.navigate(['/admin']));
      },
      error: (e) => {
        console.error(e);
        this.snackBar.open('Save failed, please try again', 'Close', { duration: 4000 });
      },
    });
  }
}