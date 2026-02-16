import { Routes } from '@angular/router';
import { Trendify } from './trendify/trendify';
import { Pagenotfound } from './pagenotfound/pagenotfound';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'trendify',
    pathMatch: 'full',
    title: 'Home page |الرئيسية',
  },
  {
    path: 'trendify',
    component: Trendify,
    title: 'Home page |الرئيسية',
  },
  {
    path: 'servy',
    loadComponent: () => import('./servy/servy').then((m) => m.Servy),
    title: 'Services',
  },
  {
    path: 'products',
    loadComponent: () => import('./products/products').then((c) => c.Products),
    title: 'Products',
  },
  {
    path: 'about-us',
    loadComponent: () => import('./about-us/about-us').then((m) => m.AboutUs),
    title: 'About Us',
  },
  {
    path: 'contact-us',
    loadComponent: () => import('./contact-us/contact-us').then((m) => m.ContactUs),
    title: 'Contact Us',
  },
  {
    path: '**',
    component: Pagenotfound,
    title: 'Error 404',
  },
];
