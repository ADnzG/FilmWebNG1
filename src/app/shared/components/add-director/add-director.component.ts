import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FilmService } from '../../services/filmListing.service'; 
import { FilmDirectorPostDTO } from '../../models/filmDriectorPost.dto'; 
import { Router } from '@angular/router';

@Component({
    selector: 'app-add-director',
    templateUrl: './add-director.component.html',
    styleUrls: ['./add-director.component.css'],
    changeDetection: ChangeDetectionStrategy.Default, // OnPush is fine, but Default is simpler for forms
    imports: [CommonModule, ReactiveFormsModule]
})
export class AddDirectorComponent implements OnInit {
  directorForm!: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  constructor(
    private fb: FormBuilder,
    private filmService: FilmService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.directorForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(100)]],
      lastName: ['', [Validators.required, Validators.maxLength(100)]],
      // Input type="date" will return a string in YYYY-MM-DD format
      dateOfBirth: ['', Validators.required], 
    });
  }

  onSubmit(): void {
    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;

    if (this.directorForm.invalid) {
      this.isSubmitting = false;
      return;
    }

    
    const formValues = this.directorForm.value;
    const newDirector: FilmDirectorPostDTO = {
      firstName: formValues.firstName,
      lastName: formValues.lastName,
      dateOfBirth: formValues.dateOfBirth,
      
      averageRating: 0, 
    };

    this.filmService.postDirector(newDirector).subscribe({
      next: () => {
        this.submitSuccess = true;
        this.isSubmitting = false;
        this.directorForm.reset();

        // setTimeout(() => this.router.navigate(['/films']), 2000); 
      },
      error: (err) => {
        console.error('Director Post Failed:', err);
        this.submitError = true;
        this.isSubmitting = false;
      },
    });
  }
}