import { Component, input } from '@angular/core';
import { Hike } from '../../models/hike.model';

@Component({
  selector: 'app-hike-card',
  imports: [],
  templateUrl: './hike-card.html',
  styleUrl: './hike-card.scss',
})
export class HikeCard {
  hike = input.required<Hike>();
}