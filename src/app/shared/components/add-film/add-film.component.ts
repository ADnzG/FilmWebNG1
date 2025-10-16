import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable, EMPTY, catchError, map } from 'rxjs';

import { FilmService } from '../../services/filmListing.service'; 
import { FilmListingPostDTO } from '../../models/filmListingPost.dto';
import { FilmDirectorDTO } from '../../models/filmDirector.dto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-film',
  standalone: true,
  templateUrl: './add-film.component.html',
  styleUrls: ['./add-film.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [CommonModule, ReactiveFormsModule],
})
export class AddFilmComponent implements OnInit {
  filmForm!: FormGroup;
  directors$!: Observable<FilmDirectorDTO[]>; // Observable for the dropdown data
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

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