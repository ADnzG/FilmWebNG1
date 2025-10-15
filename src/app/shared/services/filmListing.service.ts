import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { FilmListingDTO } from '../../filmListing.dto';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class FilmService {




    private apiUrl = 'https://localhost:7289/api/filmListings';

    constructor(private http: HttpClient) {}

    getFilms(): Observable<FilmListingDTO[]> {
        return this.http.get<FilmListingDTO[]>(this.apiUrl);
    }
  /* getFilms(): Observable<FilmListingDTO[]> {
    console.log('FilmService: Fetching films...');
    // Mock data for now
    const mockFilms: FilmListingDTO[] = [
      {
        FilmId: 1,
        Name: 'The Angular Awakens',
        Description: 'A young developer learns the ways of the framework.',
        Genre: 'Sci-Fi',
        DurationMinutes: '128',
        Rating: 5,
        Price: 14.99,
        FilmDirectorId: 101
      },
      {
        FilmId: 2,
        Name: 'Change Detection Chronicles',
        Description: 'When performance meets destiny.',
        Genre: 'Drama',
        DurationMinutes: '112',
        Rating: 4,
        Price: 12.49,
        FilmDirectorId: 102
      },
      {
        FilmId: 3,
        Name: 'NgRx Reloaded',
        Description: 'State management like never before.',
        Genre: 'Action',
        DurationMinutes: '135',
        Rating: 4,
        Price: 15.99,
        FilmDirectorId: 103
      }
    ];

    // Simulate API delay
    return of(mockFilms).pipe();
  } */


}
