import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { HikeService } from '../../services/hike';
import { HikeCard } from '../../components/hike-card/hike-card';
import { withLoadState } from '../../../../shared/load-state';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-hike-list',
  imports: [HikeCard, RouterLink, MatButtonModule],
  templateUrl: './hike-list.html',
  styleUrl: './hike-list.scss',
})
export class HikeList {

  private hikeService = inject(HikeService);

  state = toSignal(
    withLoadState(this.hikeService.getHikes()),
    { requireSync: true }
  );  
}
