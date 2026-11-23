export interface Review {
  _id: string;
  rating: number;
  comment: string;
  reviewDate: string;
}

export interface CreateReviewDto {
  rating: number;
  comment: string;
}