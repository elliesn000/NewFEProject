import { Component, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ArticleForm } from '../article-form/article-form';
import { Article, ArticleFormValue, ArticleInput } from '../models/article';
import { ArticleService } from '../services/article-service';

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

  onSave(value: ArticleFormValue) {
    const article: ArticleInput = {
      ...value,
    };

    this.service.add(article);

    this.form().resetForm();

    this.snackBar
      .open('saved. create another aticle', 'return Admin', { duration: 6000 })
      .onAction()
      .subscribe(() => this.router.navigate(['/admin']));
  }

  backToAdmin() {
    this.router.navigate(['/admin']);
  }
}