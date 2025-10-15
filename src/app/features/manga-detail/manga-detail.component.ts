import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { MangaService } from '../../core/services/manga.service';
import { Manga } from '../../core/models/manga.model';
import { Review } from '../../core/models/review.model';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-manga-detail',
  standalone: true,
  imports: [CommonModule, NavbarComponent, RouterLink],
  templateUrl: './manga-detail.component.html',
  styleUrls: ['./manga-detail.component.scss'],
})
export class MangaDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private mangaService = inject(MangaService);

  manga = signal<Manga | undefined>(undefined);
  reviews: Review[] = [];
  loading = signal<boolean>(true);
  isLiked = signal<boolean>(false);

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const id = +params['id'];
      this.loadMangaDetail(id);
    });
  }

  loadMangaDetail(id: number) {
    this.loading.set(true);

    forkJoin({
      manga: this.mangaService.getMangaById(id),
      reviews: this.mangaService.getMangaReviews(id),
    }).subscribe({
      next: ({ manga, reviews }) => {
        this.manga.set(manga.data);
        this.reviews = reviews.data.slice(0, 5);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading manga:', error);
        this.loading.set(false);
      },
    });
  }

  getGenres(): string {
    return (
      this.manga()
        ?.genres.map((g) => g.name)
        .join(', ') || ''
    );
  }

  getAuthors(): string {
    return (
      this.manga()
        ?.authors.map((a) => a.name)
        .join(', ') || ''
    );
  }

  addLike(): void {
    return this.isLiked.update((prev) => !prev);
  }
}
