import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FirebaseService, Blog, Film, FaqItem, InquiryForm, HeroVideo } from '../../services/firebase';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { Observable } from 'rxjs';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.scss']
})
export class Admin implements OnInit {
  activeTab: 'hero' | 'blogs' | 'films' | 'faqs' | 'inquiries' = 'inquiries';
  
  // Data
  blogs$: Observable<Blog[]>;
  films$: Observable<Film[]>;
  faqs$: Observable<FaqItem[]>;
  inquiries$: Observable<InquiryForm[]>;
  heroVideo: HeroVideo | null = null;

  // Forms
  heroForm: FormGroup;
  blogForm: FormGroup;
  filmForm: FormGroup;
  faqForm: FormGroup;

  // State
  isSaving = false;
  editingId: string | null = null;
  uploadedPhotos: string[] = [];

  constructor(
    private fb: FirebaseService,
    private formBuilder: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.blogs$ = this.fb.getAllBlogs();
    this.films$ = this.fb.getAllFilms();
    this.faqs$ = this.fb.getAllFaqs();
    this.inquiries$ = this.fb.getInquiries();

    this.heroForm = this.formBuilder.group({
      youtubeUrl: ['', Validators.required],
      active: [true]
    });

    this.blogForm = this.formBuilder.group({
      title: ['', Validators.required],
      coupleNames: ['', Validators.required],
      location: ['', Validators.required],
      date: [''],
      coverImage: ['', Validators.required],
      description: ['', Validators.required],
      order: [0],
      active: [true],
      featured: [false]
    });

    this.filmForm = this.formBuilder.group({
      title: ['', Validators.required],
      coupleNames: ['', Validators.required],
      location: ['', Validators.required],
      youtubeUrl: ['', Validators.required],
      description: [''],
      order: [0],
      active: [true],
      featured: [false]
    });

    this.faqForm = this.formBuilder.group({
      question: ['', Validators.required],
      answer: ['', Validators.required],
      order: [0],
      active: [true]
    });
  }

  ngOnInit() {
    this.fb.getHeroVideos().subscribe(videos => {
      this.heroVideo = videos[0] || null;
      if (this.heroVideo) this.heroForm.patchValue(this.heroVideo);
    });
  }

  /* ── Tab Management ── */
  setTab(tab: any) {
    this.activeTab = tab;
    this.resetForms();
  }

  resetForms() {
    this.editingId = null;
    this.blogForm.reset({ order: 0, active: true, featured: false });
    this.filmForm.reset({ order: 0, active: true, featured: false });
    this.faqForm.reset({ order: 0, active: true });
    this.uploadedPhotos = [];
  }

  /* ── Hero ── */
  async saveHero() {
    if (this.heroForm.invalid) return;
    this.isSaving = true;
    await this.fb.saveHeroVideo(this.heroForm.value).toPromise();
    this.isSaving = false;
    alert('Hero video updated!');
  }

  /* ── Blogs ── */
  async onPhotoUpload(event: any) {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    this.isSaving = true;
    for (let file of files) {
      const url = await this.fb.uploadImage(file, `blogs/${Date.now()}_${file.name}`);
      this.uploadedPhotos.push(url);
    }
    this.isSaving = false;
  }

  async saveBlog() {
    if (this.blogForm.invalid) return;
    this.isSaving = true;
    const data = { ...this.blogForm.value, photos: this.uploadedPhotos };
    
    if (this.editingId) {
      await this.fb.updateBlog(this.editingId, data).toPromise();
    } else {
      await this.fb.addBlog(data).toPromise();
    }
    
    this.isSaving = false;
    this.resetForms();
  }

  editBlog(blog: Blog) {
    this.editingId = blog.id!;
    this.blogForm.patchValue(blog);
    this.uploadedPhotos = blog.photos || [];
    window.scrollTo(0,0);
  }

  deleteBlog(id: string) {
    if (confirm('Delete this blog?')) this.fb.deleteBlog(id);
  }

  /* ── Films ── */
  async saveFilm() {
    if (this.filmForm.invalid) return;
    this.isSaving = true;
    if (this.editingId) {
      await this.fb.updateFilm(this.editingId, this.filmForm.value).toPromise();
    } else {
      await this.fb.addFilm(this.filmForm.value).toPromise();
    }
    this.isSaving = false;
    this.resetForms();
  }

  editFilm(film: Film) {
    this.editingId = film.id!;
    this.filmForm.patchValue(film);
    window.scrollTo(0,0);
  }

  deleteFilm(id: string) {
    if (confirm('Delete this film?')) this.fb.deleteFilm(id);
  }

  /* ── FAQ ── */
  async saveFaq() {
    if (this.faqForm.invalid) return;
    this.isSaving = true;
    if (this.editingId) {
      await this.fb.updateFaq(this.editingId, this.faqForm.value).toPromise();
    } else {
      await this.fb.addFaq(this.faqForm.value).toPromise();
    }
    this.isSaving = false;
    this.resetForms();
  }

  editFaq(faq: FaqItem) {
    this.editingId = faq.id!;
    this.faqForm.patchValue(faq);
    window.scrollTo(0,0);
  }

  deleteFaq(id: string) {
    if (confirm('Delete this FAQ?')) this.fb.deleteFaq(id);
  }

  /* ── Logout ── */
  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
