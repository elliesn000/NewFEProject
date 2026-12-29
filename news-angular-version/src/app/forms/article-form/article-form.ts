import { Component, computed, input, output, linkedSignal } from '@angular/core';
import { form, FormField, maxLength, pattern, readonly as fieldReadonly, required, submit, validate } from '@angular/forms/signals';
import { MatInputModule } from '@angular/material/input';
import { Article, ArticleInputRequest, IMAGE_REGEX } from '../../models/article';
import { FieldError } from './field-error';
import { MatButton } from '@angular/material/button';

const TITLE_REGEX = /^[^<>{}\[\]\\|^`~@#*]+$/u;

@Component({
  imports: [FieldError, MatInputModule, FormField, MatButton],
  selector: 'app-article-form',
  styleUrl: './article-form.scss',
  templateUrl: './article-form.html',
})
export class ArticleForm {
  readonly submitLabel = input('Save');
  readonly articleInput = input<Article | null>(null);
  readonly readOnly = input<boolean>(false);
  readonly cancelled = output<void>();
  readonly saved = output<ArticleInputRequest>();

  private readonly isPublished = computed(() => this.articleInput()?.status === 'Published');

  readonly articleSignal = linkedSignal({
    source: this.articleInput,
    computation: (articleFrInput): ArticleInputRequest => ({
      title: articleFrInput?.title ?? '',
      content: articleFrInput?.content ?? '',
      imageUrl: articleFrInput?.imageUrl ?? '',
    }),
  });

  readonly articleForm = form(this.articleSignal, (a) => {
    fieldReadonly(a, () => this.readOnly());
    //title
    required(a.title, { message: 'title can not empty' });
    validate(a.title, ({ value }) =>
      value().length > 0 && value().trim() === ''
        ? { kind: 'blank', message: 'title not only spaces' }
        : undefined,
    );
    pattern(a.title, TITLE_REGEX, { message: 'title invalid' });
    maxLength(a.title, 200, { message: 'title is too long, need < 200 characters' });

    //content
    maxLength(a.content, 1500, { message: 'content is too long, need < 1500 characters' });
    validate(a.content, ({ value }) =>
      this.isPublished() && value().trim() === ''
        ? { kind: 'contentRequired', message: 'published article need content' }
        : undefined,
    );
    validate(a.imageUrl, ({ value }) =>
      this.isPublished() && !IMAGE_REGEX.test(value().trim())
        ? { kind: 'imageUrl', message: 'published article need a valid image link' }
        : undefined,
    );
  });

  //image-normal-warning
  protected readonly imageWarning = computed(() => {
    const v = this.articleSignal();
    const path = v.imageUrl.trim();

    return !this.isPublished() && path !== '' && !IMAGE_REGEX.test(path)
      ? 'image link invalid. if you want public, need valid link.'
      : '';
  });


onSubmit(event: Event) {
    event.preventDefault();
    if (this.readOnly()) return;

    submit(this.articleForm, async () => {
      const a = this.articleSignal();
      this.saved.emit({
        title: a.title.trim(),
        content: a.content.trim(),
        imageUrl: a.imageUrl.trim(),
      });
    });
  }

  resetForm() {
    this.articleSignal.set({ title: '', content: '', imageUrl: '' });
    this.articleForm().reset();
  }
}