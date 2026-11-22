import { Component, inject, input } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { LoadState, withLoadState } from '../../../../shared/load-state';
import { Hike } from '../../models/hike.model';
import { HikeService } from '../../services/hike';

@Component({
  selector: 'app-hike-details',
  imports: [],
  templateUrl: './hike-details.html',
  styleUrl: './hike-details.scss',
})
export class HikeDetails {
  private hikeService = inject(HikeService);

  readonly id = input.required<string>();

  readonly initial: LoadState<Hike> = { status: 'loading' };

  state = toSignal(
    toObservable(this.id).pipe(
      switchMap((id) => withLoadState(this.hikeService.getHikeById(id))),
    ),
    { initialValue: this.initial },
  );
}
