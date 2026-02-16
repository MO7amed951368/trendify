import { Component, inject, OnInit } from '@angular/core';
import { Movie } from '../movie';
import { Trend } from '../trend';
import { Recommendation } from "../recommendation/recommendation";

@Component({
  selector: 'app-trendify',
  imports: [Recommendation],
  templateUrl: './trendify.html',
  styleUrl: './trendify.css',
})
export class Trendify implements OnInit {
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
