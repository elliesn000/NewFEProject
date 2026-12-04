import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Article } from '../models/article.model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class serviceArticle {
    constructor(private http: HttpClient) {}

    public getAll(): Observable<Article[]> {
        return this.http.get<Article[]>('https://localhost:7014/api/articles').pipe(map(articleAnswers => {
            const myTransformedAnswer : Article[] = [];
            articleAnswers.forEach((item) => {
                myTransformedAnswer.push({
                      id: item.id,
                      title: item.title,
                      content: item.content,
                      imageUrl: item.imageUrl,
                      status: item.status,
                      createdAt: item.createdAt
                });
            });
            return myTransformedAnswer;
        }));
    };
    
    public getById(id: number): Observable<any> {
        return this.http.get('{https://localhost:7014/api/articles}/${id}');
    }

    public add(article: any): Observable<any> {
        return this.http.post('https://localhost:7014/api/articles', article)
    }

    // update(id: number, article: any): Observable<any> {
    //     return this.http.put()
    // }
}
