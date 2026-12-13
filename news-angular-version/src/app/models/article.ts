export type ArticleStatus = 'Draft' | 'Published' | 'Deleted';

export interface Article {
  id: number;
  title: string;
  content: string;
  imageUrl: string;
  status: ArticleStatus;
  createdAt: string;
}

export type ArticleInputRequest = Pick<Article, 'title' | 'content' | 'imageUrl' >

export type ArticleStatusRequest = Pick<Article, 'status' >

export const IMAGE_REGEX = /^(https?:\/\/|\/).+\.(png|jpe?g|webp|gif)(\?.*)?$/i;
