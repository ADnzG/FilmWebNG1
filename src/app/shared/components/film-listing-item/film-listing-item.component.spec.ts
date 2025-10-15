import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilmListingItemComponent } from './film-listing-item.component';

describe('FilmListingItemComponent', () => {
  let component: FilmListingItemComponent;
  let fixture: ComponentFixture<FilmListingItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmListingItemComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FilmListingItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
