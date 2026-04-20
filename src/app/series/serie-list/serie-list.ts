import { Component } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-serie-list',
  standalone: false,
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css',
})
export class SerieList implements OnInit {

  series: Serie[] = [];
  selectedSerie: Serie | null = null;
  averageSeasons: number = 0;

  constructor(private serieService: SerieService) { }

  getSeries(): Array<Serie> {
    this.serieService.getSeries().subscribe((series) => {
      this.series = series;
      this.calculateAverageSeasons();
    });
    return this.series;
  }

  calculateAverageSeasons(): void {
    let total = 0;

    for (let s of this.series) {
      total += s.seasons;
    }

    this.averageSeasons = total / this.series.length;
  }

  selectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }

  ngOnInit(): void {
    this.getSeries();
  }

}