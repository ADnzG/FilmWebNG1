import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { FilmListingDTO } from '../../models/filmListing.dto';

@Component({
  selector: 'app-film-listing-item',
  standalone: true,
  templateUrl: './film-listing-item.component.html',
  styleUrls: ['./film-listing-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FilmListingItemComponent {
  @Input({ required: true }) film!: FilmListingDTO;

  get ratingStars(): string {

    return String(this.film.rating) || 'No rating';
  }
}
