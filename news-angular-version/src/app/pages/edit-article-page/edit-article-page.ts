import { Component, inject, input, OnInit, signal, numberAttribute } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Article, ArticleInputRequest, ArticleStatusRequest } from '../../models/article';
import { ArticleService } from '../../services/article-service';
import { AuthApiService } from '../../services/api/auth.service';
import { ArticleForm } from '../../forms/article-form/article-form';
import { StatusForm } from '../../forms/status-form/status-form';

@Component({
  selector: 'app-page-edit-article',
  imports: [ArticleForm, RouterLink, StatusForm],
  templateUrl: './edit-article-page.html',
})
export class EditArticlePage implements OnInit {
  private readonly service = inject(ArticleService);
  private readonly authService = inject(AuthApiService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly id = input.required({ transform: numberAttribute });

  protected readonly article = signal<Article | null>(null);

  protected readonly canEdit = this.authService.canEditArticle;
  protected readonly canChangeStatus = this.authService.canPublishArticle;

  ngOnInit() {
    this.loadArticle();
  }

  private loadArticle() {
    this.service.getById(this.id()).subscribe({
      next: (data) => this.article.set(data),
      error: () => this.snackBar.open('load failed', 'close', { duration: 3000 }),
    });
  }

  protected onSaved(value: ArticleInputRequest) {
    if (!this.canEdit()) return;

    this.service.update(this.id(), value).subscribe({
      next: () => {
        this.loadArticle();
        this.snackBar
          .open('updated!', 'back to Admin Page', { duration: 3000 })
          .onAction()
          .subscribe(() => this.router.navigate(['/admin']));
      },
      error: () => this.snackBar.open('update failed', 'close', { duration: 3000 }),
    });
  }

  protected onStatusSaved(value: ArticleStatusRequest) {
    if (!this.canChangeStatus()) return;

    this.service.updateStatus(this.id(), value).subscribe({
      next: () => {
        this.loadArticle();
        this.snackBar.open('status updated!', 'close', { duration: 3000 });
      },
      error: () => this.snackBar.open('update status failed', 'close', { duration: 3000 }),
    });
  }

  protected backToAdmin() {
    this.router.navigate(['/admin']);
  }
}