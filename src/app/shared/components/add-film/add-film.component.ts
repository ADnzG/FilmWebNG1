import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable, EMPTY, catchError, map } from 'rxjs';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { FilmService } from '../../services/filmListing.service'; 
import { FilmListingPostDTO } from '../../models/filmListingPost.dto';
import { FilmDirectorDTO } from '../../models/filmDirector.dto';
import { Router } from '@angular/router';

@Component({
    selector: 'app-add-film',
    templateUrl: './add-film.component.html',
    styleUrls: ['./add-film.component.css'],
    changeDetection: ChangeDetectionStrategy.Default,
    imports: [CommonModule, ReactiveFormsModule, AutoCompleteModule]
})
export class AddFilmComponent implements OnInit {
  filmForm!: FormGroup;
  directors$!: Observable<FilmDirectorDTO[]>; // Observable for the dropdown data
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  private allGenres: string[] = [
    'Action', 'Adventure', 'Comedy', 'Drama', 'Horror', 
    'Sci-Fi', 'Thriller', 'Romance', 'Fantasy', 'Documentary', 
    'Animation', 'Crime', 'Mystery', 'War', 'Western'
  ];

  filteredGenres: string[] = [];

  constructor(
    private fb: FormBuilder,
    private filmService: FilmService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // 1. Initialize the Form
    this.filmForm = this.fb.group({
      name: ['', Validators.required],
      genre: ['', Validators.required],
      description: ['', Validators.required],
      durationMinutes: [0, [Validators.required, Validators.min(0)]], // Only numbers
      price: [0, [Validators.required, Validators.min(0)]], // Price as number
      rating: [0, [Validators.required, Validators.min(0), Validators.max(10)]], // Rating 0-10
      directorId: [null, Validators.required], // Director ID is critical
    });

    // 2. Fetch the Directors List
    this.directors$ = this.filmService.getDirectors().pipe(
      catchError(err => {
        console.error('Failed to load directors for dropdown:', err);
        // Display an error or return an empty array
        return EMPTY; 
      })
    );
  }

  filterGenre(event: any): void {
    const query = event.query.toLowerCase();
    console.log('Autocomplete triggered with query:', query);
    this.filteredGenres = this.allGenres.filter(genre => 
      genre.toLowerCase().startsWith(query)
    );
    console.log('Autocomplete finished with filtered:', this.filteredGenres);
  }

  onSubmit(): void {
    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;

    if (this.filmForm.invalid) {
        // Mark all fields as touched to display validation messages
        this.filmForm.markAllAsTouched();
        this.isSubmitting = false;
        return;
    }

    const formValues = this.filmForm.value;
    const newFilm: FilmListingPostDTO = {
      // Ensure Price/Rating are cast to numbers before sending
      ...formValues,
      price: Number(formValues.price),
      rating: Number(formValues.rating),
      directorId: Number(formValues.directorId),
      durationMinutes: Number(formValues.durationMinutes),
      // durationMinutes is left as string to match your C# DTO
    };
    console.log('Submitting new film:', newFilm);
    this.filmService.postFilm(newFilm).subscribe({
      next: () => {
        this.submitSuccess = true;
        this.isSubmitting = false;
        this.filmForm.reset({
            price: 0, 
            rating: 0,
            directorId: null
        }); // Reset form, setting defaults for numbers
      },
      error: (err) => {
        console.error('Film Post Failed:', err);
        this.submitError = true;
        this.isSubmitting = false;
      },
    });
  }
}