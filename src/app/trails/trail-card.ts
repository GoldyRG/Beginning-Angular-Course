import { TitleCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Trail } from './types';

@Component({
  selector: 'app-trails-trail-card',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './trail-card.html',
  styleUrl: './trail-card.css',
  host: {
    '[class.ring-4]': 'trail().favorite',
    '[class.ring-success]': 'trail().favorite',
  },
})
export class TrailCard {
  readonly trail = input.required<Trail>();
  readonly favoriteToggled = output<void>();

  toggleFavorite(): void {
    this.favoriteToggled.emit();
  }
}
