
import { Component, inject } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { ShowService } from '../../services/show.service';

import { Show } from '../../models/show';

import { ShowCard } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,

  imports: [
    FormsModule,
    ShowCard
  ],

  templateUrl: './shows.html',
  styleUrl: './shows.css'
})

export class Shows {

  private showService = inject(ShowService);

  shows: Show[] = [];

  filteredShows: Show[] = [];

  searchText = '';

  selectedLanguage = '';
  selectedGenre = '';
  selectedStatus = '';
  selectedRating = '';

  loading = false;

  errorMessage = '';

  ngOnInit(): void {
    this.loadShows();
  }

  // Fetch all shows
  loadShows(): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService.getAllShows().subscribe({

      next: (data) => {

        this.shows = data;

        this.applyFilters();

        this.loading = false;

      },

      error: () => {

        this.errorMessage =
          'Unable to load TV shows. Please try again later.';

        this.loading = false;

      }

    });

  }

  // Search shows using API
  searchShows(): void {

    if (!this.searchText.trim()) {

      this.loadShows();

      return;

    }

    this.loading = true;
    this.errorMessage = '';

    this.showService.searchShows(this.searchText.trim())
      .subscribe({

        next: (data) => {

          this.shows = data.map(item => item.show);

          this.applyFilters();

          this.loading = false;

        },

        error: () => {

          this.errorMessage = 'Unable to search shows.';

          this.loading = false;

        }

      });

  }

  // Apply all filters
  applyFilters(): void {

    this.filteredShows = this.shows.filter(show => {

      const languageMatch =
        !this.selectedLanguage ||
        show.language === this.selectedLanguage;

      const genreMatch =
        !this.selectedGenre ||
        show.genres.includes(this.selectedGenre);

      const statusMatch =
        !this.selectedStatus ||
        show.status === this.selectedStatus;

      const rating = show.rating?.average;

      let ratingMatch = true;

      if (this.selectedRating === 'high') {
        ratingMatch = rating !== null &&
          rating !== undefined && rating >= 8;
      }

      else if (this.selectedRating === 'medium') {
        ratingMatch = rating !== null &&
          rating !== undefined &&
          rating >= 6 && rating < 8;
      }

      else if (this.selectedRating === 'low') {
        ratingMatch = rating !== null &&
          rating !== undefined && rating < 6;
      }

      else if (this.selectedRating === 'unrated') {
        ratingMatch = rating == null;
      }

      return languageMatch &&
        genreMatch &&
        statusMatch &&
        ratingMatch;

    });

  }

  // Reset filters
  resetFilters(): void {

    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedStatus = '';
    this.selectedRating = '';

    this.applyFilters();

  }

}
