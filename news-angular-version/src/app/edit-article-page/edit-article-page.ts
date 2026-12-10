import { Component, computed, inject, input, OnInit, signal, numberAttribute } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ArticleForm } from '../article-form/article-form';
import { Article, ArticleFormValue } from '../models/article';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ArticleService } from '../services/article-service';

@Component({
  selector: 'app-page-edit-article',
  imports: [ArticleForm, RouterLink],
  templateUrl: './edit-article-page.html',
})

export class EditArticlePage implements OnInit {
  private readonly service = inject(ArticleService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly id = input.required({ transform: numberAttribute });

  protected article = signal<Article | null>(null);
  protected notFound = signal(false);

  ngOnInit() {
    this.service.getById(this.id()).subscribe({
      next: (data) => this.article.set(data),
      error: () => this.notFound.set(true),
    });
  }

 protected onSaved(value: ArticleFormValue) {
    this.service.update(this.id(), value).subscribe({
      next: () => {
        this.snackBar
          .open('updated!', 'back to Admin Page', { duration: 3000 })
          .onAction()
          .subscribe(() => this.router.navigate(['/admin']));
      },
      error: () => this.snackBar.open('update failed', 'close', { duration: 3000 }),
    });
  }

  protected backToAdmin() {
    this.router.navigate(['/admin']);
  }
}