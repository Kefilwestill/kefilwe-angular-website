import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class HeroComponent {
  stats = [
    { value: '4+', label: 'Angular projects shipped' },
    { value: '2026', label: 'Women Techsters Fellow' },
    { value: '3', label: 'cloud & security certs' }
  ];
}