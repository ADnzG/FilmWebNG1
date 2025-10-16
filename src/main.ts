import { bootstrapApplication } from '@angular/platform-browser';
import { FilmListComponent } from './app/shared/components/film-lister/film-lister.component';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http';

/* bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient()
  ]
}).catch(err => console.error(err)); */
bootstrapApplication(AppComponent, appConfig) 
  .catch(err => console.error(err));