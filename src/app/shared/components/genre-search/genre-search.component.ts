import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable, EMPTY, catchError, startWith, switchMap } from 'rxjs';

import { FilmService } from '../../services/filmListing.service'; 
import { FilmListingDTO } from '../../models/filmListing.dto'; 
import { FilmListingItemComponent } from '../film-listing-item/film-listing-item.component'; 
import { AutoCompleteModule } from 'primeng/autocomplete';

@Component({
    selector: 'app-genre-search',
    templateUrl: './genre-search.component.html',
    styleUrls: ['./genre-search.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule, ReactiveFormsModule, FilmListingItemComponent,AutoCompleteModule]
})
export class GenreSearchComponent implements OnInit {
  searchForm!: FormGroup;
  filmsByGenre$!: Observable<FilmListingDTO[]>;
  isLoading$!: Observable<boolean>;
  
  // Use a property to hold any errors
  searchError: string | null = null; 
  private allGenres: string[] = [
    'Action', 'Adventure', 'Comedy', 'Drama', 'Horror', 
    'Sci-Fi', 'Thriller', 'Romance', 'Fantasy', 'Documentary', 
    'Animation', 'Crime', 'Mystery', 'War', 'Western'
  ];

  filteredGenres: string[] = [];


  constructor(private fb: FormBuilder, private filmService: FilmService) {
    console.log("GenreSearchComponent: constructor called");
  }

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      genre: ['', Validators.required],
    });

    // 1. Create a stream of films from the form value changes
    this.filmsByGenre$ = this.searchForm.get('genre')!.valueChanges.pipe(
      // Only process when the form is submitted (or use a dedicated button click)
      // For a simple 'search on change', this is fine. For submit, see the onSubmit method below.
      // For a cleaner implementation, let's use a separate Observable stream triggered by a submit.
      startWith(''), // Initial value
      // We will now use an explicit `onSubmit` method to trigger the search.
      // Set filmsByGenre$ to EMPTY initially, and let onSubmit update it.
      switchMap(() => EMPTY) 
    );
  }
  
  onSubmit(): void {
    this.searchError = null; // Clear previous errors
    if (this.searchForm.valid) {
      const genre = this.searchForm.value.genre.trim();
      
      // Use switchMap to cancel any previous requests and start a new one
      this.filmsByGenre$ = this.filmService.getFilmsByGenre(genre).pipe(
        catchError(err => {
          console.error("Genre search failed:", err);
          this.searchError = `Could not load films for genre: ${genre}. Please try again.`;
          return EMPTY; // Return an EMPTY observable to prevent the stream from breaking
        })
      );
    }
  }
  filterGenre(event: any): void {
    const query = event.query.toLowerCase();
    console.log('Autocomplete triggered with query:', query);
    this.filteredGenres = this.allGenres.filter(genre => 
      genre.toLowerCase().startsWith(query)
    );
    console.log('Autocomplete finished with filtered:', this.filteredGenres);
  }
}