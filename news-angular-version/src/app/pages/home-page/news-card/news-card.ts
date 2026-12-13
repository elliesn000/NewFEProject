import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { display } from '../../../services/constants';
import { Article } from '../../../models/article';

@Component({
  imports: [MatCardModule],
  selector: 'app-news-card',
  styleUrl: './news-card.scss',
  templateUrl: './news-card.html',
})
export class NewsCard {
  newsInput = input.required<Article>();
  displayInput = input<display>(display.normal);
  displayDefine = display;
}