
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Show } from '../../models/show';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { RatingStatusPipe } from '../../pipes/rating-status.pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe';

@Component({
  selector: 'app-show-card',
  standalone: true,
  imports: [
    RouterLink,
    GenreFormatPipe,
    RuntimeFormatPipe,
    RatingStatusPipe,
    ShowStatusPipe
  ],
  templateUrl: './show-card.html',
  styleUrl: './show-card.css'
})
export class ShowCard {
  @Input() show!: Show;
}
