import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { FirebaseService, Blog } from '../../services/firebase';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-blogs',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, RouterLink],
  templateUrl: './blogs.html',
  styleUrls: ['./blogs.scss']
})
export class BlogsPage implements OnInit {
  blogs$: Observable<Blog[]>;

  constructor(private fb: FirebaseService) {
    this.blogs$ = this.fb.getBlogs();
  }

  ngOnInit(): void {}
}
