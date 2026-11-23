import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Review, CreateReviewDto } from '../models/review.model';
import { Hike } from '../../hikes/models/hike.model';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/v1/hikes';

  createReview(hikeId: string, review: CreateReviewDto): Observable<Hike> {
  return this.http.post<Hike>(
    `${this.apiUrl}/${hikeId}/reviews`,
    review
  );
}
  updateReview(
    hikeId: string,
    reviewId: string,
    changes: CreateReviewDto
  ): Observable<Hike> {
    return this.http.put<Hike>(
      `${this.apiUrl}/${hikeId}/reviews/${reviewId}`,
      changes
    );
  }
}