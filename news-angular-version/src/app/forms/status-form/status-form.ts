import { Component, input, output, linkedSignal } from '@angular/core';
import { form, FormField, submit, validate } from '@angular/forms/signals';
import { MatFormField, MatLabel } from '@angular/material/input';
import { Article, ArticleStatusRequest } from '../../models/article';
import { MatOption, MatSelectModule } from '@angular/material/select';
import { FieldError } from '../article-form/field-error';
import { MatButton } from '@angular/material/button';

const IMAGE_REGEX = /^(https?:\/\/|\/).+\.(png|jpe?g|webp|gif)(\?.*)?$/i;

@Component({
  imports: [MatFormField, MatLabel, MatOption, MatSelectModule, FieldError, FormField, MatButton],
  selector: 'app-status-form',
  styleUrl: './status-form.scss',
  templateUrl: './status-form.html',
})

export class StatusForm {

  readonly submitLabel = input('Update Status');
  readonly articleInput = input<Article | null>(null);
  readonly saved = output<ArticleStatusRequest>();

  readonly articleStatusSignal = linkedSignal({
    source: this.articleInput,
    computation: (article): ArticleStatusRequest => ({
      status: article?.status ?? 'Draft',
    }),
  });

  readonly articleStatusForm = form(this.articleStatusSignal, (a) => {

    validate(a.status, ({ value }) => {
      if (value() != 'Published') return undefined;

      const article = this.articleInput();
      if (!(article?.content ?? '').trim()) {
        return { kind: 'content', message: 'public needs content. Update content first.' };
      }
      if (!IMAGE_REGEX.test((article?.imageUrl ??'').trim())) {
        return { kind: 'image', message: 'public needs a valid image link. Update it first.' };
      }
      return undefined;
    });
  });

  onSubmit(event: Event) {
    event.preventDefault();
    
    if (this.articleStatusSignal().status === this.articleInput()?.status) return;

    submit(this.articleStatusForm, async () => {      
      this.saved.emit({ status: this.articleStatusSignal().status });

    });
  }
}
