import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Article, ArticleInputRequest, ArticleStatusRequest } from '../models/article';

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.baseUrl}/articles`;

  public getAll(): Observable<Article[]> {
    return this.http.get<Article[]>(this.url);
  }

  public getAllAdmin(): Observable<Article[]> {
    return this.http.get<Article[]>(`${this.url}/admin`);
  }

  public getById(id: number): Observable<Article> {
    return this.http.get<Article>(`${this.url}/${id}`);
  }

  public add(article: ArticleInputRequest): Observable<Article> {
    return this.http.post<Article>(`${this.url}/admin/create`, article);
  }

  public update(id: number, article: ArticleInputRequest): Observable<Article> {
    return this.http.put<Article>(`${this.url}/admin/${id}/edit`, article);
  }

  public updateStatus(id: number, status: ArticleStatusRequest): Observable<void> {
    return this.http.patch<void>(`${this.url}/admin/${id}/status`, status);
  }

  public softDelete(id: number): Observable<Article> {
    return this.http.patch<Article>(`${this.url}/admin/${id}/softDelete`, null);
  }
}