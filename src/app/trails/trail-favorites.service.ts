import { Injectable, signal } from '@angular/core';
import { Trail, TrailModel } from './types';

@Injectable({
  providedIn: 'root',
})
export class TrailFavoritesService {
  private readonly favoriteTrailIds = signal<string[]>([]);

  toggleFavorite(trailId: string): void {
    this.favoriteTrailIds.update((currentFavorites) =>
      currentFavorites.includes(trailId)
        ? currentFavorites.filter((id) => id !== trailId)
        : [...currentFavorites, trailId],
    );
  }

  isFavorite(trailId: string): boolean {
    return this.favoriteTrailIds().includes(trailId);
  }

  getTrailModels(trails: Trail[]): TrailModel[] {
    return trails.map((trail) => ({
      ...trail,
      favorite: this.isFavorite(trail.id),
    }));
  }
}
