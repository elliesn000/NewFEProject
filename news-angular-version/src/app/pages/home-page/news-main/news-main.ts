import { Component, inject, signal, computed } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { NewsCard } from '../news-card/news-card';
import { NewsScrolling } from '../news-scrolling/news-scrolling';
import { ArticleService } from '../../../services/article-service';
import { display } from '../../../services/constants';
import { Article } from '../../../models/article';

@Component({
  imports: [NewsCard, NewsScrolling, MatTabsModule, MatCardModule],
  selector: 'app-news-main',
  styleUrl: './news-main.scss',
  templateUrl: './news-main.html',
})
export class NewsMain {
  private service = inject(ArticleService);
  private readonly articles = signal<Article[]>([]);

  private loadArticles() {
    this.service.getAll().subscribe((item)=> {
      this.articles.set(item);
      console.log('full', this.articles());
    })
  }

  protected readonly publishedArticles = computed(() =>
    this.articles()
      .filter((a) => a.status === 'Published')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
  );

    constructor() {
    this.loadArticles();
    console.log(this.publishedArticles());
  }

  highlightArticles = computed(() => this.publishedArticles().slice(0, 2) );
  normalArticles = computed(() => this.publishedArticles().slice(2, 4) );
  mdArticles = computed(() => this.publishedArticles().slice(1) );

  mostReadArticles = this.publishedArticles;
  mostCommentedArticles = computed(() => [...this.publishedArticles()].reverse() );

  public landscapeDisplay: display = display.landscape;
  public normalDisplay: display = display.normal;
  public noimgDisplay: display = display.noimg;
}