import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { AnimeService } from '../../core/services/anime.service';
import { Anime } from '../../core/models/anime.model';
import { Review } from '../../core/models/review.model';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-anime-detail',
  standalone: true,
  imports: [CommonModule, NavbarComponent, RouterLink],
  templateUrl: './anime-detail.component.html',
  styleUrls: ['./anime-detail.component.scss'],
})
export class AnimeDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private animeService = inject(AnimeService);

  anime = signal<Anime | undefined>(undefined);
  reviews = signal<Review[]>([]);
  loading = signal<boolean>(true);
  isLiked = signal<boolean>(false);

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const id = +params['id'];
      this.loadAnimeDetail(id);
    });
  }

  loadAnimeDetail(id: number) {
    this.loading.set(true);

    forkJoin({
      anime: this.animeService.getAnimeById(id),
      reviews: this.animeService.getAnimeReviews(id),
    }).subscribe({
      next: ({ anime, reviews }) => {
        this.anime.set(anime.data);
        this.reviews.set(reviews.data.slice(0, 5));
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading anime:', error);
        this.loading.set(false);
      },
    });
  }

  getGenres(): string {
    return (
      this.anime()
        ?.genres.map((g) => g.name)
        .join(', ') || ''
    );
  }

  getStudios(): string {
    return (
      this.anime()
        ?.studios.map((s) => s.name)
        .join(', ') || ''
    );
  }

  addLike(): void {
    return this.isLiked.update((prev) => !prev);
  }
}
