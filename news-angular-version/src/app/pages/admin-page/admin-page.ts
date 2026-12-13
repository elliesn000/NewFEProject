import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { Article } from '../../models/article';
import { ArticleService } from '../../services/article-service';

@Component({
  imports: [MatButton, MatTableModule, RouterLink, DatePipe],
  selector: 'app-admin-page',
  styleUrl: './admin-page.scss',
  templateUrl: './admin-page.html',
})
export class AdminPage {

  private readonly service = inject(ArticleService);
  private readonly articles = signal<Article[]>([]);

  constructor() {
    this.loadArticles();
  }

  private loadArticles() {
    this.service.getAll().subscribe((item)=> {
      console.log(item);
      this.articles.set(item);
    })
  }  

  protected readonly sortedArticles = computed(() =>
    [...this.articles()].sort(
      // (a, b) => {        
      //   return a.status - b.status || a.createdAt.localeCompare(b.createdAt);
      // }
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    ),
  );

  protected displayedColumns = ['id', 'title', 'imageUrl', 'createdAt', 'status'];
}