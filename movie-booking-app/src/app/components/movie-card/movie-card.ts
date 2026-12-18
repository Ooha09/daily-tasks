
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Movie } from '../../models/movie';
import { MovieHighlight } from '../../directives/movie-highlight';
import { TrendingMovie } from '../../directives/trending-movie';

import { DiscountPipe } from '../../pipes/discount-pipe';
import { MovieDurationPipe } from '../../pipes/movie-duration-pipe';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [
    CommonModule,
    MovieHighlight,
    TrendingMovie,
    DiscountPipe,
    MovieDurationPipe
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCard {

  @Input() movie!: Movie;

  bookTicket(): void {

    if (this.movie.availableSeats > 0 && this.movie.status === 'Now Showing') {

      this.movie.availableSeats--;

      if (this.movie.availableSeats === 0) {
        this.movie.status = 'Housefull';
      }

      alert('Ticket booked successfully!');

    } else {
      alert('Tickets are not available!');
    }

  }

}
