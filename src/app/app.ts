import { Component } from '@angular/core';
import { PageHeader } from './headings/page-header/page-header';
import { TrailsList } from './trails/trails-list';

@Component({
  selector: 'app-root',
  imports: [PageHeader, TrailsList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
