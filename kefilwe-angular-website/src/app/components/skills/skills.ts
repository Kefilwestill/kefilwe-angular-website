import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillGroup {
  title: string;
  note: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class SkillsComponent {
  groups: SkillGroup[] = [
    { title: 'Frontend', note: 'Where I spend most of my time',
      skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'RxJS & Signals'] },
    { title: 'Cloud & Systems', note: 'STEP UP II Trainee track',
      skills: ['Microsoft Azure (AZ-900)', 'AWS Fundamentals', 'Firebase Hosting'] },
    { title: 'Tools & Platforms', note: 'Daily drivers',
      skills: ['Git & GitHub', 'GitHub Codespaces', 'Zoho CRM', 'Netlify'] },
    { title: 'Security & AI', note: 'Adjacent strengths',
      skills: ['Fortinet NSE', 'Huawei Security', 'Generative AI for Professionals'] }
  ];
}