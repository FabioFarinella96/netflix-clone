import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { AnimeDetailComponent } from './features/anime-detail/anime-detail.component';
import { MangaDetailComponent } from './features/manga-detail/manga-detail.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'anime/:id',
    component: AnimeDetailComponent,
  },
  {
    path: 'manga/:id',
    component: MangaDetailComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
