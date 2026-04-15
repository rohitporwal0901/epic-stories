import { Component, OnInit, OnDestroy, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FirebaseService } from '../../services/firebase';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './hero.html',
  styleUrls: ['./hero.scss']
})
export class HeroComponent implements OnInit, OnDestroy {
  videoUrl: SafeResourceUrl | null = null;
  videoReady = false;
  private sub = new Subscription();

  // Default fallback YouTube ID (cinematic wedding video)
  private defaultVideoId = 'tyBJioe8gOs';

  constructor(
    private fb: FirebaseService,
    private sanitizer: DomSanitizer,
    private zone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.setVideo(this.defaultVideoId);

    this.sub.add(this.fb.getHeroVideos().subscribe({
      next: (videos) => {
        const active = videos.find(v => v.active);
        if (active?.youtubeUrl) {
          const id = this.fb.extractYouTubeId(active.youtubeUrl);
          if (id) this.setVideo(id);
        }
      },
      error: () => {}
    }));
  }

  setVideo(id: string) {
    const url = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&rel=0&showinfo=0&iv_load_policy=3&modestbranding=1&fs=0&disablekb=1&start=1`;
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    this.cdr.markForCheck();
  }

  onVideoLoad() {
    setTimeout(() => this.zone.run(() => {
      this.videoReady = true;
      this.cdr.markForCheck();
    }), 800);
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }
}
