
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
      poster: 'https://images.moneycontrol.com/static-mcnews/2024/11/20241127060233_jdjdiwkjncjncc-2024-11-27T113221.102.jpg?impolicy=website&width=770&height=431',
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
      poster: 'https://static.toiimg.com/photo/msid-113734788/113734788.jpg?31084',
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
      poster: 'https://cdn.gulte.com/wp-content/uploads/2022/03/RRR-Review.jpg',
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
      poster: 'https://wallpapers.com/images/hd/dope-avengers-wallpaper-5veswnsxg1hv241m.jpg',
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
      poster: 'https://i.pinimg.com/originals/46/37/db/4637dbeccdf457d9086f4e19e3737863.jpg',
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
      poster: 'https://i.pinimg.com/originals/91/55/3c/91553c9fee4a66c3c2aa8f9aab8603a8.jpg',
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
      poster: 'https://www.cinejosh.com/newsimg/newsmainimg/kantara-2-getting-ready_b_2101231233.jpg',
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
      poster: 'https://image.tmdb.org/t/p/w500/wjyUcWRVvXaZQ4iahA3TNvrsDls.jpg',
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
