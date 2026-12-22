
import { Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { ShowService } from '../../services/show.service';
import { Show } from '../../models/show';

import { RatingStatusPipe } from '../../pipes/rating-status.pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pipe';

@Component({
  selector: 'app-show-details',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './show-details.html',
  styleUrl: './show-details.css'
})
export class ShowDetails implements OnInit {

  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  show: Show | null = null;

  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid show ID';
      return;
    }

    this.loadShow(id);
  }

  loadShow(id: number): void {
    this.loading = true;

    this.showService.getShowById(id).subscribe({

      next: (data) => {
        this.show = data;
        this.loading = false;
      },

      error: () => {
        this.errorMessage = 'Unable to load show details.';
        this.loading = false;
      }

    });
  }
}
