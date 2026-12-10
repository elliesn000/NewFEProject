import { Component, inject, signal } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { NewsCard } from '../news-card/news-card';
import { NewsScrolling } from '../news-scrolling/news-scrolling';
import { ArticleService } from '../../services/article-service';
import { display } from '../../services/constants';
import { Article } from '../../models/article';

@Component({
  imports: [NewsCard, NewsScrolling, MatTabsModule, MatCardModule],
  selector: 'app-news-main',
  styleUrl: './news-main.scss',
  templateUrl: './news-main.html',
})
export class NewsMain {
  private service = inject(ArticleService);
  private readonly articles = signal<Article[]>([]);

  constructor() {
    this.loadArticles();
  }

  private loadArticles() {
    this.service.getAll().subscribe((item)=> {
      this.articles.set(item);
    })
  }

  newsdata: Article[] = this.articles
    .filter((a) => a.status === 'Published')
    .sort((a, b) => new Date(b.createdDay).getTime() - new Date(a.createdDay).getTime());

  highlightArticles = this.newsdata.slice(0, 2);
  normalArticles = this.newsdata.slice(2, 4);
  mdArticles = this.newsdata.slice(1);

  mostReadArticles = this.newsdata;
  mostCommentedArticles = [...this.newsdata].reverse();

  public landscapeDisplay: display = display.landscape;
  public normalDisplay: display = display.normal;
  public noimgDisplay: display = display.noimg;
}