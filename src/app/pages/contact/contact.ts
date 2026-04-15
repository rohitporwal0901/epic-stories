import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { FirebaseService } from '../../services/firebase';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class ContactPage implements OnInit {
  contactForm!: FormGroup;
  isSubmitting = false;
  isSubmitted = false;

  services = [
    { label: 'Photography', value: 'Photography' },
    { label: 'Films', value: 'Films' },
    { label: 'Both', value: 'Both' }
  ];

  hearOptions = [
    'Instagram',
    'Facebook',
    'Google Search',
    'Referral',
    'Other'
  ];

  constructor(private fb: FormBuilder, private firebaseSvc: FirebaseService) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      weddingDate: [''],
      venue: [''],
      guestCount: [''],
      services: [[]],
      story: [''],
      hearAbout: ['']
    });
  }

  async onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    try {
      await this.firebaseSvc.addInquiry(this.contactForm.value).toPromise();
      this.isSubmitted = true;
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Please try again later.');
    } finally {
      this.isSubmitting = false;
    }
  }
}
