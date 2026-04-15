import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FirebaseService, Film } from '../../services/firebase';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-film-detail',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, RouterLink],
  templateUrl: './film-detail.html',
  styleUrls: ['./film-detail.scss']
})
export class FilmDetailPage implements OnInit {
  film: Film | null = null;
  loading = true;
  videoUrl: SafeResourceUrl | null = null;

  constructor(
    private route: ActivatedRoute,
    private fb: FirebaseService,
    private sanitizer: DomSanitizer
  ) {}

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.film = await this.fb.getFilmById(id);
      if (this.film) {
        this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
          this.fb.getYouTubeEmbedUrl(this.film.youtubeUrl) + '&autoplay=1&mute=0'
        );
      }
    }
    this.loading = false;
  }
}
