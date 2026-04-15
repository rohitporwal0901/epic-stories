import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class NavbarComponent implements OnInit {
  scrolled = false;
  menuOpen = false;

  navLinks = [
    { label: 'Home', route: '/' },
    { label: 'Blogs', route: '/blogs' },
    { label: 'Films', route: '/films' },
    { label: 'FAQ', route: '/faq' },
    { label: 'Contact', route: '/contact' },
  ];

  constructor(private router: Router) {}

  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 60; }

  ngOnInit() { this.onScroll(); }

  toggleMenu() { this.menuOpen = !this.menuOpen; }
  closeMenu() { this.menuOpen = false; }
}
