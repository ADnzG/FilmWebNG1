import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FilmListingDTO } from '../../../filmListing.dto';
import { FilmService } from '../../services/filmListing.service';
import { CommonModule } from '@angular/common';
import { FilmListingItemComponent } from '../film-listing-item/film-listing-item.component';
@Component({
  selector: 'app-film-list',
  standalone: true,
  templateUrl: './film-lister.component.html',
  styleUrls: ['./film-lister.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule,FilmListingItemComponent],
})
export class FilmListComponent implements OnInit {
  filmListings: FilmListingDTO[] = [];
  isLoading = true;

  constructor(private filmService: FilmService) {}

  ngOnInit(): void {
    this.loadFilms();
  }

  private loadFilms(): void {
    console.log('Loading films...');
    this.filmService.getFilms().subscribe({
      next: (films) => {
        this.filmListings = films;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load films:', err);
        this.isLoading = false;
      }
    });
  }
}
