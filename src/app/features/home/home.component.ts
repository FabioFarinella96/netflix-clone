import { Component, OnInit, inject, signal } from '@angular/core';

import { AnimeService } from '../../core/services/anime.service';
import { MangaService } from '../../core/services/manga.service';
import { Anime } from '../../core/models/anime.model';
import { Manga } from '../../core/models/manga.model';
import { forkJoin } from 'rxjs';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { MediaRowComponent } from '../../shared/components/media-row/media-row.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NavbarComponent, HeroComponent, MediaRowComponent, CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  private animeService = inject(AnimeService);
  private mangaService = inject(MangaService);

  heroAnime = signal<Anime | undefined>(undefined);
  topAnime = signal<Anime[]>([]);
  topManga = signal<Manga[]>([]);
  loading = signal<boolean>(true);

  ngOnInit() {
    this.loadContent();
  }

  loadContent() {
    forkJoin({
      anime: this.animeService.getTopAnime(2, 20),
      manga: this.mangaService.getTopManga(2, 20),
    }).subscribe({
      next: ({ anime, manga }) => {
        this.topAnime.set(anime.data);

        this.topManga.set(manga.data);

        // anime come hero
        if (this.topAnime().length > 0) {
          this.heroAnime.set(this.topAnime()[10]);
        }

        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading content:', error);
        this.loading.set(false);
      },
    });
  }
}
