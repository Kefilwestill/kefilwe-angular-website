import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {
  private fb = inject(FormBuilder);

  submitted = signal(false);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  channels = [
    { label: 'Email', value: 'hello@kefilwemakoro.dev', href: 'mailto:hello@kefilwemakoro.dev' },
    { label: 'GitHub', value: 'github.com/Kefilwestill', href: 'https://github.com/Kefilwestill' },
    { label: 'LinkedIn', value: 'linkedin.com/in/kefilwe-makoro', href: 'https://linkedin.com/in/kefilwe-makoro' }
  ];

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.set(true);
    this.form.reset();
  }
}