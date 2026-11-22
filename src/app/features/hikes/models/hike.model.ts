import { Review } from '../../reviews/models/review.model';

export interface Hike {
  _id: string;
  name: string;
  location: string;
  description: string;
  distanceKm: number;
  difficulty: string;
  estimatedDurationMinutes: number;
  reviews: Review[];
}