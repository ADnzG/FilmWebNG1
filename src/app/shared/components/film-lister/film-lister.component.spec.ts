import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilmListerComponent } from './film-lister.component';

describe('FilmListerComponent', () => {
  let component: FilmListerComponent;
  let fixture: ComponentFixture<FilmListerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmListerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FilmListerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
