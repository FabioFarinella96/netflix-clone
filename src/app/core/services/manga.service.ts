import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay } from 'rxjs';
import { MangaResponse, MangaDetailResponse } from '../models/manga.model';
import { ReviewsResponse } from '../models/review.model';

@Injectable({
  providedIn: 'root',
})
export class MangaService {
  private http = inject(HttpClient);
  private baseUrl = 'https://api.jikan.moe/v4';

  getTopManga(page: number = 1, limit: number = 20): Observable<MangaResponse> {
    return this.http
      .get<MangaResponse>(`${this.baseUrl}/top/manga?page=${page}&limit=${limit}`)
      .pipe(delay(400));
  }

  getMangaById(id: number): Observable<MangaDetailResponse> {
    return this.http.get<MangaDetailResponse>(`${this.baseUrl}/manga/${id}/full`);
  }

  getMangaReviews(id: number, page: number = 1): Observable<ReviewsResponse> {
    return this.http
      .get<ReviewsResponse>(`${this.baseUrl}/manga/${id}/reviews?page=${page}`)
      .pipe(delay(400));
  }
}
