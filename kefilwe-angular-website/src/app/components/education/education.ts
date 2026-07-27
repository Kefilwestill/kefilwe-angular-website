import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface EducationItem {
  title: string;
  org: string;
}

interface Certification {
  title: string;
  org: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.html',
  styleUrl: './education.css'
})
export class EducationComponent {
  education: EducationItem[] = [
    { title: 'Diploma in Information Technology — Systems Development', org: 'Richfield Holdings' },
    { title: 'Grade 12, STEM', org: 'Meyerton High School' }
  ];

  certifications: Certification[] = [
    { title: 'Microsoft Azure Fundamentals (AZ-900)', org: 'Microsoft' },
    { title: 'Zoho CRM Certification', org: 'Zoho' },
    { title: 'Fortinet NSE — Network Security', org: 'Fortinet' },
    { title: 'Huawei Security Certification', org: 'Huawei' },
    { title: 'Generative AI for Professionals — AI Expert', org: 'WeThinkCode_ / mLab' }
  ];
}