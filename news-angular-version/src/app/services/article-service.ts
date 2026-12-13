import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Article, ArticleInput } from '../models/article';

@Injectable({ providedIn: 'root' })

export class ArticleService {

  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:5020/api/articles';

  public getAll(): Observable<Article[]> {
    return this.http.get<Article[]>(this.url);      
  }

  public getById(id: number): Observable<Article> {
    return this.http.get<Article>(`${this.url}/${id}`);
  }

  public add(article: ArticleInput): Observable<Article> {
    return this.http.post<Article>(this.url, article);
  }

  public update(id: number, article: ArticleInput): Observable<Article> {
    return this.http.put<Article>(`${this.url}/${id}`, article);
  }

  public updateStatus(id: number, status: Article['status']): Observable<void> {
    return this.http.patch<void>(`${this.url}/${id}/status`, { status });
  }

}
