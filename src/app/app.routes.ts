import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './services/auth';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
    { path: 'blogs', loadComponent: () => import('./pages/blogs/blogs').then(m => m.BlogsPage) },
    { path: 'blogs/:id', loadComponent: () => import('./pages/blog-detail/blog-detail').then(m => m.BlogDetailPage) },
    { path: 'films', loadComponent: () => import('./pages/films-page/films-page').then(m => m.FilmsPage) },
    { path: 'films/:id', loadComponent: () => import('./pages/film-detail/film-detail').then(m => m.FilmDetailPage) },
    { path: 'faq', loadComponent: () => import('./pages/faq/faq').then(m => m.FaqPage) },
    { path: 'contact', loadComponent: () => import('./pages/contact/contact').then(m => m.ContactPage) },
    { path: 'admin/login', loadComponent: () => import('./pages/admin-login/admin-login').then(m => m.AdminLogin) },
    { path: 'admin', loadComponent: () => import('./pages/admin/admin').then(m => m.Admin), canActivate: [() => inject(AuthService).isLoggedIn()] },
    { path: '**', redirectTo: '' }
];
