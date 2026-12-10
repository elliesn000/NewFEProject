import { Routes } from '@angular/router';
import { AdminPage } from './admin-page/admin-page';
import { HomePage } from './home-page/home-page';
import {CreateArticlePage} from './create-article-page/create-article-page'
import {EditArticlePage} from './edit-article-page/edit-article-page'
import { ArticleForm } from './article-form/article-form';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'admin', component: AdminPage, title: 'Admin Page' },
  { path: 'admin/create', component: CreateArticlePage, title: 'Create Article' },
  { path: 'admin/edit/:id', component: EditArticlePage, title: 'Edit Article' },
];

