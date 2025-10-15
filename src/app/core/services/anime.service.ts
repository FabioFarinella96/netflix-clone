import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay } from 'rxjs';
import { AnimeResponse, AnimeDetailResponse } from '../models/anime.model';
import { ReviewsResponse } from '../models/review.model';

@Injectable({
  providedIn: 'root',
})
export class AnimeService {
  private http = inject(HttpClient);
  private baseUrl = 'https://api.jikan.moe/v4';

  getTopAnime(page: number = 1, limit: number = 20): Observable<AnimeResponse> {
    return this.http
      .get<AnimeResponse>(`${this.baseUrl}/top/anime?page=${page}&limit=${limit}`)
      .pipe(delay(400));
  }

  getAnimeById(id: number): Observable<AnimeDetailResponse> {
    return this.http.get<AnimeDetailResponse>(`${this.baseUrl}/anime/${id}/full`);
  }

  getAnimeReviews(id: number, page: number = 1): Observable<ReviewsResponse> {
    return this.http
      .get<ReviewsResponse>(`${this.baseUrl}/anime/${id}/reviews?page=${page}`)
      .pipe(delay(400));
  }
}
