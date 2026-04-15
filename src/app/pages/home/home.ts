import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar';
import { HeroComponent } from '../../components/hero/hero';
import { FooterComponent } from '../../components/footer/footer';
import { FirebaseService, Blog, Film } from '../../services/firebase';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NavbarComponent, HeroComponent, FooterComponent, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {
  featuredBlogs$: Observable<Blog[]>;
  featuredFilms$: Observable<Film[]>;

  constructor(private fb: FirebaseService) {
    this.featuredBlogs$ = this.fb.getBlogs().pipe(map(blogs => blogs.slice(0, 4)));
    this.featuredFilms$ = this.fb.getFilms().pipe(map(films => films.slice(0, 4)));
  }

  ngOnInit(): void {}
}
