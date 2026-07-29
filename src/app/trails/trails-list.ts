import { Component, computed, inject, signal } from '@angular/core';
import { TrailCard } from './trail-card';
import { TrailStats } from './trail-stats';
import { Trail } from './types';
import { Favorites } from './favorites';

@Component({
  selector: 'app-trails-list',
  standalone: true,
  imports: [TrailStats, TrailCard],
  template: `
    <div class="flex flex-col gap-4 md:flex-row">
      <app-trail-stats [trailList]="trails()" />
      <div class="grid w-fit grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-4">
        @for (trail of trails(); track trail.id) {
          <app-trails-trail-card [trail]="trail" />
        }
      </div>
    </div>
  `,
})
export class TrailsList {
  private readonly favorites = inject(Favorites);

  readonly apiTrails = signal<Trail[]>([
    {
      id: '1',
      name: 'Woodpecker Way Loop',
      miles: 1.8,
      difficulty: 'easy',
    },
    {
      id: '2',
      name: 'Eagle Rock Trail',
      miles: 3.2,
      difficulty: 'moderate',
    },
    {
      id: '3',
      name: 'Bear Creek Trail',
      miles: 2.5,
      difficulty: 'hard',
    },
    {
      id: '4',
      name: 'Cedar Ridge Trail',
      miles: 4.1,
      difficulty: 'extreme',
    },
    {
      id: '5',
      name: 'Pine Valley Trail',
      miles: 5.0,
      difficulty: 'moderate',
    },
  ]);

  protected readonly trails = computed(() => {
    const favoriteIds = this.favorites.favorites();

    return this.apiTrails().map((trail) => ({
      ...trail,
      favorite: favoriteIds.includes(trail.id),
    }));
  });
}
