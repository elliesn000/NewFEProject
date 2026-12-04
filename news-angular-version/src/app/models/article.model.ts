export type articleStatus = 'draft' | 'published' | 'deleted';

export interface Article {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  status: articleStatus;
  createdAt: string;
}

export type ArticleInput = Pick<Article, 'id' | 'title' | 'content' >

export type ArticleFormValue = Pick<Article, 'title' | 'content' | 'imageUrl' | 'status'>;