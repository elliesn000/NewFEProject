export type ArticleStatus = 'Draft' | 'Published' | 'Deleted';

export interface Article {
  id: number;
  title: string;
  content: string;
  imageUrl: string;
  status: ArticleStatus;
  createdAt: string;
}

export type ArticleInput = Pick<Article, 'title' | 'content' | 'imageUrl' >

export type ArticleFormValue = Pick<Article, 'title' | 'content' | 'imageUrl' | 'status'>;
