import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Role {
  period: string;
  title: string;
  org: string;
  current?: boolean;   // marks the role you're in right now
  points: string[];    // bullet points describing the role
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class ExperienceComponent {
  roles: Role[] = [
    {
      period: '2026 — Present',
      title: 'Cloud & Systems Administrator Trainee',
      org: 'mLab STEP UP II Programme',
      current: true,
      points: [
        'Training across Azure fundamentals, cloud administration, and systems support.',
        'Completed applied coursework on AI prompting frameworks and diagnostic reporting.'
      ]
    },
    {
      period: '2026',
      title: 'Software Development Fellow',
      org: 'Tech4Dev — Women Techsters, Class of 2026',
      points: [
        'Selected fellow in a pan-African programme supporting women in tech.',
        'Building portfolio-grade projects as part of the fellowship track.'
      ]
    },
    {
      period: '2026 — Present',
      title: 'Project Lead & Frontend Developer',
      org: 'MentorConnect',
      points: [
        'Lead the frontend build of a collaborative mentor-mentee platform.',
        'Directed kickoff planning and coordinated a small team.'
      ]
    }
    // add more roles the same way
  ];
}