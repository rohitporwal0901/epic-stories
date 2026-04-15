import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { FirebaseService, Film } from '../../services/firebase';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-films-page',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, RouterLink],
  templateUrl: './films-page.html',
  styleUrls: ['./films-page.scss']
})
export class FilmsPage implements OnInit {
  films$: Observable<Film[]>;

  constructor(private fb: FirebaseService) {
    this.films$ = this.fb.getFilms();
  }

  ngOnInit(): void {}
  
  getThumb(url: string) {
    return this.fb.getYouTubeThumbnail(url);
  }
}
