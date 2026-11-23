import { Component, inject, input, signal } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { LoadState, withLoadState } from '../../../../shared/load-state';
import { Hike } from '../../models/hike.model';
import { HikeService } from '../../services/hike';
import { RouterLink, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-hike-details',
  imports: [
    RouterLink,
    MatButtonModule
  ],
  templateUrl: './hike-details.html',
  styleUrl: './hike-details.scss',
})
export class HikeDetails {
  private hikeService = inject(HikeService);

  readonly id = input.required<string>();

  readonly initial: LoadState<Hike> = { status: 'loading' };

  private readonly router = inject(Router);

  deleting = signal(false);
  deleteError = signal<string | null>(null);

  state = toSignal(
    toObservable(this.id).pipe(
      switchMap((id) => withLoadState(this.hikeService.getHikeById(id))),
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
}
