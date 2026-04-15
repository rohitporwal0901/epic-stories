import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection, collectionData,
  doc, setDoc, updateDoc, deleteDoc,
  addDoc, orderBy, query, where, getDocs, getDoc
} from '@angular/fire/firestore';
import {
  Storage,
  ref, uploadBytes, getDownloadURL, deleteObject
} from '@angular/fire/storage';
import { Observable, from } from 'rxjs';

/* ── Interfaces ── */
export interface Film {
  id?: string;
  title: string;
  coupleNames: string;
  location: string;
  youtubeUrl: string;
  description?: string;
  tags?: string[];
  thumbnailUrl?: string;
  order: number;
  active: boolean;
  featured?: boolean;
  createdAt?: any;
}

export interface Blog {
  id?: string;
  title: string;
  coupleNames: string;
  location: string;
  date?: string;
  coverImage: string;
  photos: string[];
  description: string;
  videoUrl?: string;
  tags?: string[];
  order: number;
  active: boolean;
  featured?: boolean;
  createdAt?: any;
}

export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
  order: number;
  active: boolean;
}

export interface HeroVideo {
  id?: string;
  youtubeUrl: string;
  active: boolean;
}

export interface InquiryForm {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  weddingDate?: string;
  venue?: string;
  guestCount?: string;
  services?: string[];
  story?: string;
  hearAbout?: string;
  status: 'new' | 'read' | 'responded';
  createdAt?: any;
}

export interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  phone: string;
  email: string;
  instagram: string;
  facebook: string;
  youtube: string;
  address: string;
}

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  private firestore = inject(Firestore);
  private storage = inject(Storage);

  /* ── Films ── */
  getFilms(): Observable<Film[]> {
    const q = query(collection(this.firestore, 'films'), where('active', '==', true), orderBy('order'));
    return collectionData(q, { idField: 'id' }) as Observable<Film[]>;
  }
  getAllFilms(): Observable<Film[]> {
    const q = query(collection(this.firestore, 'films'), orderBy('order'));
    return collectionData(q, { idField: 'id' }) as Observable<Film[]>;
  }
  async getFilmById(id: string): Promise<Film | null> {
    const snap = await getDoc(doc(this.firestore, 'films', id));
    return snap.exists() ? { id: snap.id, ...snap.data() } as Film : null;
  }
  addFilm(film: Omit<Film, 'id'>) {
    return from(addDoc(collection(this.firestore, 'films'), { ...film, createdAt: new Date() }));
  }
  updateFilm(id: string, data: Partial<Film>) {
    return from(updateDoc(doc(this.firestore, 'films', id), data));
  }
  deleteFilm(id: string) {
    return from(deleteDoc(doc(this.firestore, 'films', id)));
  }

  /* ── Blogs ── */
  getBlogs(): Observable<Blog[]> {
    const q = query(collection(this.firestore, 'blogs'), where('active', '==', true), orderBy('order'));
    return collectionData(q, { idField: 'id' }) as Observable<Blog[]>;
  }
  getAllBlogs(): Observable<Blog[]> {
    const q = query(collection(this.firestore, 'blogs'), orderBy('order'));
    return collectionData(q, { idField: 'id' }) as Observable<Blog[]>;
  }
  async getBlogById(id: string): Promise<Blog | null> {
    const snap = await getDoc(doc(this.firestore, 'blogs', id));
    return snap.exists() ? { id: snap.id, ...snap.data() } as Blog : null;
  }
  addBlog(blog: Omit<Blog, 'id'>) {
    return from(addDoc(collection(this.firestore, 'blogs'), { ...blog, createdAt: new Date() }));
  }
  updateBlog(id: string, data: Partial<Blog>) {
    return from(updateDoc(doc(this.firestore, 'blogs', id), data));
  }
  deleteBlog(id: string) {
    return from(deleteDoc(doc(this.firestore, 'blogs', id)));
  }

  /* ── FAQ ── */
  getFaqs(): Observable<FaqItem[]> {
    const q = query(collection(this.firestore, 'faqs'), where('active', '==', true), orderBy('order'));
    return collectionData(q, { idField: 'id' }) as Observable<FaqItem[]>;
  }
  getAllFaqs(): Observable<FaqItem[]> {
    const q = query(collection(this.firestore, 'faqs'), orderBy('order'));
    return collectionData(q, { idField: 'id' }) as Observable<FaqItem[]>;
  }
  addFaq(faq: Omit<FaqItem, 'id'>) {
    return from(addDoc(collection(this.firestore, 'faqs'), faq));
  }
  updateFaq(id: string, data: Partial<FaqItem>) {
    return from(updateDoc(doc(this.firestore, 'faqs', id), data));
  }
  deleteFaq(id: string) {
    return from(deleteDoc(doc(this.firestore, 'faqs', id)));
  }

  /* ── Hero Video ── */
  getHeroVideos(): Observable<HeroVideo[]> {
    return collectionData(collection(this.firestore, 'heroVideos'), { idField: 'id' }) as Observable<HeroVideo[]>;
  }
  saveHeroVideo(data: HeroVideo) {
    return from(setDoc(doc(this.firestore, 'heroVideos', 'main'), data));
  }

  /* ── Inquiries ── */
  getInquiries(): Observable<InquiryForm[]> {
    const q = query(collection(this.firestore, 'inquiries'), orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<InquiryForm[]>;
  }
  addInquiry(form: Omit<InquiryForm, 'id' | 'status' | 'createdAt'>) {
    return from(addDoc(collection(this.firestore, 'inquiries'), { ...form, status: 'new', createdAt: new Date() }));
  }
  updateInquiryStatus(id: string, status: InquiryForm['status']) {
    return from(updateDoc(doc(this.firestore, 'inquiries', id), { status }));
  }

  /* ── Site Settings ── */
  getSiteSettings(): Observable<SiteSettings[]> {
    return collectionData(collection(this.firestore, 'settings')) as Observable<SiteSettings[]>;
  }
  saveSiteSettings(settings: SiteSettings) {
    return from(setDoc(doc(this.firestore, 'settings', 'main'), settings));
  }

  /* ── Storage ── */
  async uploadImage(file: File, path: string): Promise<string> {
    const storageRef = ref(this.storage, path);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  }

  /* ── YouTube helpers ── */
  getYouTubeEmbedUrl(url: string): string {
    const id = this.extractYouTubeId(url);
    return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;
  }
  getYouTubeMutedEmbed(url: string): string {
    const id = this.extractYouTubeId(url);
    return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&rel=0&showinfo=0&iv_load_policy=3&modestbranding=1&fs=0&disablekb=1&start=1`;
  }
  getYouTubeThumbnail(url: string): string {
    const id = this.extractYouTubeId(url);
    return `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
  }
  extractYouTubeId(url: string): string {
    const match = url?.match(/(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/user\/\S+|\/ytscreeningroom\?v=|\/sandalsResorts#\w\/\w\/.*[a-z]\/))([\w\-]{11})/);
    return match ? match[1] : '';
  }
}
