import { Component, input } from '@angular/core';
import { Hike } from '../../models/hike.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hike-card',
  imports: [ RouterLink ],
  templateUrl: './hike-card.html',
  styleUrl: './hike-card.scss',
})
export class HikeCard {
  hike = input.required<Hike>();
}