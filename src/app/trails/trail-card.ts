import { TitleCasePipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { Favorites } from './favorites';
import { TrailModel } from './types';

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
  readonly trail = input.required<TrailModel>();
  readonly favoriteToggled = output<void>();
  protected readonly favorites = inject(Favorites);

  protected toggleFavorite(): void {
    this.favorites.toggleFavorite(this.trail().id);
    this.favoriteToggled.emit();
  }
}
