import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { AdminPage } from './pages/admin-page/admin-page';
import { CreateArticlePage } from './pages/create-article-page/create-article-page';
import { EditArticlePage } from './pages/edit-article-page/edit-article-page';
import { HomePage } from './pages/home-page/home-page';

export const routes: Routes = [
  
  { path: '', component: HomePage },

  
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes'),
  },

  
{
    path: 'admin',
    canActivate: [authGuard],
    children: [
      { path: '', component: AdminPage, title: 'Admin Page' },
      {
        path: 'create',
        component: CreateArticlePage,
        title: 'Create Article',
        canActivate: [roleGuard(['ContentCreator', 'SuperAdmin'])],
      },
      { path: 'edit/:id', component: EditArticlePage, title: 'Edit Article' },
    ],
  },

  
  { path: '**', redirectTo: '' },
];