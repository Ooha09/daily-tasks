
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';

import { ShowService } from '../../services/show.service';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pipe';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    DatePipe,
    RuntimeFormatPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css'
})
export class Episodes implements OnInit {

  route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  episodes: any[] = [];
  filteredEpisodes: any[] = [];
  seasons: number[] = [];

  selectedSeason: number | '' = '';

  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid show ID';
      return;
    }

    this.loadEpisodes(id);
  }

  loadEpisodes(id: number): void {
    this.loading = true;
    this.errorMessage = '';

    this.showService.getEpisodesByShowId(id).subscribe({

      next: (data) => {
        this.episodes = data || [];

        this.seasons = [
          ...new Set(
            this.episodes
              .map(episode => episode.season)
              .filter(season => season != null)
          )
        ].sort((a, b) => a - b);

        this.filteredEpisodes = [...this.episodes];

        this.loading = false;
      },

      error: () => {
        this.errorMessage = 'Unable to load episodes. Please try again.';
        this.loading = false;
      }

    });
  }

  applySeasonFilter(): void {
    if (this.selectedSeason === '') {
      this.filteredEpisodes = [...this.episodes];
    } else {
      this.filteredEpisodes = this.episodes.filter(
        episode => episode.season === Number(this.selectedSeason)
      );
    }
  }
}
