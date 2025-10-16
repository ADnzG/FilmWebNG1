// app.routes.ts
import { Routes } from '@angular/router';
import { FilmListComponent } from './shared/components/film-lister/film-lister.component'; // Your existing component
import { GenreSearchComponent } from './shared/components/genre-search/genre-search.component'; // Your new component
import { AddDirectorComponent } from './shared/components/add-director/add-director.component'; // New component
import { DirectorsListComponent } from './shared/components/director-list/director-list.component';
import { AddFilmComponent } from './shared/components/add-film/add-film.component';
export const routes: Routes = [
    { path: 'films', component: FilmListComponent },
    { path: 'top-rated-by-genre', component: GenreSearchComponent },
    { path: 'directors', component: DirectorsListComponent },
    { path: 'add-film', component: AddFilmComponent },
    { path: 'add-director', component: AddDirectorComponent }, 
    { path: '', redirectTo: '/films', pathMatch: 'full' },
    // ... other routes
];