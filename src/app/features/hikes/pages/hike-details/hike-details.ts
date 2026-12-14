
import { Component, inject, input, signal } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap, combineLatest } from 'rxjs';
import { LoadState, withLoadState } from '../../../../shared/load-state';
import { Hike } from '../../models/hike.model';
import { HikeService } from '../../services/hike';
import { RouterLink, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReviewService, } from '../../../reviews/services/review';
import { CreateReviewDto, Review } from '../../../reviews/models/review.model';
import { AuthCustomService } from '../../../../core/auth/auth-custom';

@Component({
  selector: 'app-hike-details',
  standalone: true,
  imports: [
    RouterLink,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './hike-details.html',
  styleUrl: './hike-details.scss',
})
export class HikeDetails {

  protected readonly auth = inject(AuthCustomService);
  private hikeService = inject(HikeService);
  private reviewService = inject(ReviewService);
  private fb = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  readonly initial: LoadState<Hike> = { status: 'loading' };

  deleting = signal(false);
  deleteError = signal<string | null>(null);

  submittingReview = signal(false);
  reviewError = signal<string | null>(null);
  reviewSuccess = signal(false);

  editingReview = signal<Review | null>(null);
  refresh = signal(0);

  reviewForm = this.fb.nonNullable.group({
    rating: [5, [
      Validators.required,
      Validators.min(1),
      Validators.max(5)
    ]],
    comment: ['', [
      Validators.required,
      Validators.minLength(1)
    ]]
  });

  state = toSignal(
    combineLatest([
      toObservable(this.id),
      toObservable(this.refresh)
    ]).pipe(
      switchMap(([id]) =>
        withLoadState(this.hikeService.getHikeById(id))
      ),
    ),
    { initialValue: this.initial },
  );

  deleteHike(hike: Hike): void {
    if (!confirm(`Delete ${hike.name}?`)) return;

    this.deleting.set(true);
    this.deleteError.set(null);

    this.hikeService.deleteHike(hike._id).subscribe({
      next: () => this.router.navigate(['/hikes']),
      error: (err: Error) => {
        this.deleteError.set(err.message);
        this.deleting.set(false);
      }
    });
  }

  editReview(review: Review): void {
    this.editingReview.set(review);

    this.reviewForm.patchValue({
      rating: review.rating,
      comment: review.comment
    });
  }

  cancelReviewEdit(): void {
    this.editingReview.set(null);
    this.reviewForm.reset({
      rating: 5,
      comment: ''
    });
    this.reviewError.set(null);
  }

  submitReview(): void {
    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      return;
    }

    this.submittingReview.set(true);
    this.reviewError.set(null);
    this.reviewSuccess.set(false);

    const review: CreateReviewDto = this.reviewForm.getRawValue();
    const editing = this.editingReview();

    const request = editing
      ? this.reviewService.updateReview(this.id(), editing._id, review)
      : this.reviewService.createReview(this.id(), review);

    request.subscribe({
      next: () => {
        this.submittingReview.set(false);
        this.reviewSuccess.set(true);
        this.editingReview.set(null);

        this.reviewForm.reset({
          rating: 5,
          comment: ''
        });

        this.refresh.update(value => value + 1);
      },
      error: (err: Error) => {
        this.reviewError.set(err.message);
        this.submittingReview.set(false);
      }
    });
  }
}
