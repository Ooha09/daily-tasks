
import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Movie } from '../../models/movie';
import { MovieCard } from '../movie-card/movie-card';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCard],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies {

  selectedLanguage = 'All';

  selectedStatus = 'All';

  languages = ['All', 'Telugu', 'English', 'Tamil', 'Kannada'];

  statuses = ['All', 'Now Showing', 'Coming Soon', 'Housefull'];

  showTimings = ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM'];

  movies: Movie[] = [

    {
      id: 1,
      name: 'Pushpa 2',
      poster: 'https://picsum.photos/seed/pushpa/400/600',
      language: 'Telugu',
      genre: 'Action',
      description: 'An action drama following the journey of Pushpa Raj.',
      releaseDate: '2024-12-05',
      duration: 200,
      ticketPrice: 250,
      discountPercentage: 10,
      rating: 8.5,
      availableSeats: 50,
      status: 'Now Showing'
    },

    {
      id: 2,
      name: 'Devara',
      poster: 'https://picsum.photos/seed/devara/400/600',
      language: 'Telugu',
      genre: 'Action Drama',
      description: 'A powerful story set in a coastal village.',
      releaseDate: '2024-09-27',
      duration: 175,
      ticketPrice: 220,
      discountPercentage: 5,
      rating: 8.2,
      availableSeats: 35,
      status: 'Now Showing'
    },

    {
      id: 3,
      name: 'RRR',
      poster: 'https://picsum.photos/seed/rrr/400/600',
      language: 'Telugu',
      genre: 'Action',
      description: 'An adventurous story about two legendary revolutionaries.',
      releaseDate: '2022-03-25',
      duration: 187,
      ticketPrice: 300,
      discountPercentage: 15,
      rating: 9.0,
      availableSeats: 0,
      status: 'Housefull'
    },

    {
      id: 4,
      name: 'Avengers Endgame',
      poster: 'https://picsum.photos/seed/avengers/400/600',
      language: 'English',
      genre: 'Superhero',
      description: 'The Avengers unite for their final battle to save the universe.',
      releaseDate: '2019-04-26',
      duration: 181,
      ticketPrice: 350,
      discountPercentage: 10,
      rating: 9.2,
      availableSeats: 60,
      status: 'Now Showing'
    },

    {
      id: 5,
      name: 'Leo',
      poster: 'https://picsum.photos/seed/leo/400/600',
      language: 'Tamil',
      genre: 'Action Thriller',
      description: 'A cafe owner faces a mysterious past.',
      releaseDate: '2023-10-19',
      duration: 164,
      ticketPrice: 200,
      discountPercentage: 8,
      rating: 8.1,
      availableSeats: 40,
      status: 'Now Showing'
    },

    {
      id: 6,
      name: 'Vikram',
      poster: 'https://picsum.photos/seed/vikram/400/600',
      language: 'Tamil',
      genre: 'Action Thriller',
      description: 'A special agent investigates a dangerous criminal network.',
      releaseDate: '2022-06-03',
      duration: 175,
      ticketPrice: 230,
      discountPercentage: 12,
      rating: 8.8,
      availableSeats: 25,
      status: 'Now Showing'
    },

    {
      id: 7,
      name: 'Kantara',
      poster: 'https://picsum.photos/seed/kantara/400/600',
      language: 'Kannada',
      genre: 'Adventure Drama',
      description: 'A village story connected with nature and tradition.',
      releaseDate: '2022-09-30',
      duration: 148,
      ticketPrice: 180,
      discountPercentage: 5,
      rating: 8.9,
      availableSeats: 45,
      status: 'Coming Soon'
    },

    {
      id: 8,
      name: 'Salaar',
      poster: 'https://picsum.photos/seed/salaar/400/600',
      language: 'Telugu',
      genre: 'Action',
      description: 'Two friends become part of a powerful kingdom.',
      releaseDate: '2026-12-25',
      duration: 175,
      ticketPrice: 280,
      discountPercentage: 10,
      rating: 8.6,
      availableSeats: 70,
      status: 'Coming Soon'
    }

  ];

  get filteredMovies(): Movie[] {

    return this.movies.filter(movie => {

      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      return languageMatch && statusMatch;

    });

  }

}
