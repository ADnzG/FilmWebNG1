import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilmListComponent } from './shared/components/film-lister/film-lister.component';
import { RouterModule } from '@angular/router';
import { RouterOutlet } from '@angular/router';
@Component({
    selector: 'app-root',
    imports: [CommonModule, RouterModule, RouterOutlet],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Film Listings Demo 🎬';
}
