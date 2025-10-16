import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, EMPTY, catchError, startWith } from 'rxjs';

import { FilmDirectorDTO } from '../../models/filmDirector.dto'; 
import { FilmService } from '../../services/filmListing.service';

@Component({
  selector: 'app-directors-list',
  standalone: true,
  templateUrl: './director-list.component.html',
  styleUrls: ['./director-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  // You might create a director-item component later, but for now, we'll list them directly
})
export class DirectorsListComponent implements OnInit {
  directors$!: Observable<FilmDirectorDTO[]>;
  loadingError: string | null = null;

  constructor(private filmService: FilmService) {}

  ngOnInit(): void {
    // Start the fetch operation immediately
    this.directors$ = this.filmService.getDirectors().pipe(
      // startWith will ensure a value is emitted right away (e.g., empty array)
      startWith([] as FilmDirectorDTO[]), 
      catchError(err => {
        console.error('Failed to load directors:', err);
        this.loadingError = 'Failed to load the list of directors. Check API connection.';
        return EMPTY; // Stop the Observable stream on error
      })
    );
  }

  // Helper function for the template to track items
  trackByDirectorId(index: number, director: FilmDirectorDTO): number {
    return director.filmDirectorId;
  }
}