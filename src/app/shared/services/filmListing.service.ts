import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { FilmListingDTO } from '../models/filmListing.dto';
import { HttpClient } from '@angular/common/http';
import { FilmDirectorPostDTO } from '../models/filmDriectorPost.dto';
import { FilmDirectorDTO } from '../models/filmDirector.dto';
import { FilmListingPostDTO } from '../models/filmListingPost.dto';
@Injectable({ providedIn: 'root' })
export class FilmService {




    private filmApiUrl = 'https://localhost:7289/api/filmListings';
    private directorApiUrl = 'https://localhost:7289/api/filmDirectors';
    constructor(private http: HttpClient) {}

    getFilms(): Observable<FilmListingDTO[]> {
        console.log('FilmService: getFilms called');
        console.log('Fetching films from API:', this.filmApiUrl);
        const a= this.http.get<FilmListingDTO[]>(this.filmApiUrl);
        console.log('HTTP GET Observable:', a);
        return a;
    }

    getFilmsByGenre(genre: string): Observable<FilmListingDTO[]> {
        // Encode the genre parameter in case it contains special characters
        const url = `${this.filmApiUrl}/${encodeURIComponent(genre)}`;
        return this.http.get<FilmListingDTO[]>(url);
    }

    postDirector(director: FilmDirectorPostDTO): Observable<any> {
        // The API expects the JSON body
        return this.http.post(this.directorApiUrl, director);
    }

    getDirectors(): Observable<FilmDirectorDTO[]> {
        return this.http.get<FilmDirectorDTO[]>(this.directorApiUrl);
    }


    postFilm(film: FilmListingPostDTO): Observable<any> {
        console.log('FilmService: postFilm called with', film);
        return this.http.post(this.filmApiUrl, film);
    }
}


