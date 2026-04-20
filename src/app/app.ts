import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SeriesModule } from './series/series-module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SeriesModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('taller-angular');
}
