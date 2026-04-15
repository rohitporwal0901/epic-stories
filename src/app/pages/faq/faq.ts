import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { FirebaseService, FaqItem } from '../../services/firebase';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent],
  templateUrl: './faq.html',
  styleUrls: ['./faq.scss']
})
export class FaqPage implements OnInit {
  faqs$: Observable<FaqItem[]>;
  activeIndex: number | null = null;

  constructor(private fb: FirebaseService) {
    this.faqs$ = this.fb.getFaqs();
  }

  ngOnInit(): void {}

  toggle(index: number) {
    this.activeIndex = this.activeIndex === index ? null : index;
  }
}
