import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PageHeader } from './headings/page-header/page-header';

@Component({
  selector: 'app-root',
  imports: [PageHeader, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
