import { Component, signal } from '@angular/core';
import { TrailCard } from './trail-card';
import { TrailStats } from './trail-stats';
import { Trail } from './types';

@Component({
  selector: 'app-trails-list',
  standalone: true,
  imports: [TrailStats, TrailCard],
  template: `
    <div class="flex flex-col gap-4 md:flex-row">
      <app-trail-stats [trailList]="trails()" />
      <div class="grid w-fit grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-4">
        @for (trail of trails(); track trail.name) {
          <app-trails-trail-card [trail]="trail" (favoriteToggled)="toggleFavorite(trail.name)" />
        }
      </div>
    </div>
  `,
})
export class TrailsList {
  readonly trails = signal<Trail[]>([
    {
      name: 'Woodpecker Way Loop',
      miles: 1.8,
      difficulty: 'easy',
      favorite: false,
    },
    {
      name: 'Eagle Rock Trail',
      miles: 3.2,
      difficulty: 'moderate',
      favorite: true,
    },
    {
      name: 'Bear Creek Trail',
      miles: 2.5,
      difficulty: 'hard',
      favorite: false,
    },
    {
      name: 'Cedar Ridge Trail',
      miles: 4.1,
      difficulty: 'extreme',
      favorite: false,
    },
    {
      name: 'Pine Valley Trail',
      miles: 5.0,
      difficulty: 'moderate',
      favorite: false,
    },
  ]);

  toggleFavorite(name: string): void {
    this.trails.update((trails) =>
      trails.map((trail) => (trail.name === name ? { ...trail, favorite: !trail.favorite } : trail)),
    );
  }
}
