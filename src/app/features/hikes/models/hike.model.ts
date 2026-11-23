import { Review } from '../../reviews/models/review.model';

export interface Hike {
  _id: string;
  name: string;
  location: string;
  description: string;
  distanceInKm: number;
  difficulty: 'easy' | 'medium' | 'hard';  
  duration: number;
  reviews: Review[];
}

export interface CreateHikeDto {
  name: string;
  location: string;
  description: string;
  distanceInKm: number;
  difficulty: 'easy' | 'medium' | 'hard';  
  duration: number;
}

export interface UpdateHikeDto {
  name: string;
  location: string;
  description: string;
  distanceInKm: number;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;
}
