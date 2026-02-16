import { Component, inject, OnInit } from '@angular/core';
import { Movie } from '../movie';
import { Trend } from '../trend';

@Component({
  selector: 'app-recommendation',
  imports: [],
  templateUrl: './recommendation.html',
  styleUrl: './recommendation.css',
})
export class Recommendation implements OnInit {
  private readonly movies = inject(Movie);
  ListMovies: Trend[] = [];
  ngOnInit(): void {
    this.getDataMovies();
  }
  getDataMovies() {
    this.movies.getAllMovies().subscribe({
      next: (res) => {
        console.log(res.results);

        this.ListMovies = res.results;
      },
      error: (err) => {
        console.error('Error fetching movies:', err);
      },
    });
  }
}
