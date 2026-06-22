// services/project.service.ts
import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private projects: Project[] = [
    {
      id: 1,
      title: 'Designing Medical Wellness',
      viewTitle: 'Smart Design, Smarter Growth: The Grand Equity Story',
      description: `We partnered with Grand Equity Properties to strengthen their brand presence and digital footprint. 
      Our team crafted a distinct visual identity that reflected trust, sophistication, and modern real estate values.`,
      client: 'Grand Equity Properties',
      location: 'Maryland, United States of America',
      completionDate: '2025',
      projectType: 'Branding and Design',
      technologies: ['Corel Draw', 'Photoshop', 'CSS', 'INVISION'],
      overview: `We partnered with Grand Equity Properties to strengthen their brand presence and digital footprint. 
      Our team crafted a distinct visual identity that reflected trust, sophistication, and modern real estate values. 
      Alongside branding, we developed a tailored social media strategy that boosted engagement, expanded their audience reach, and positioned them as a credible voice in the property market. The result was a cohesive brand identity and measurable growth across their digital platforms.`,
      objectives: [
        'Build a professional and trustworthy brand identity.',
        'Increase online visibility and reach.',
        'Drive engagement with target audiences.',
        'Generate quality leads through digital platforms.',
        'Position the brand as a modern leader in real estate.'
      ],
      methodology: `We combined strategic branding with data-driven social media management, 
      using tailored content and engagement campaigns to grow visibility and trust.`,
      results: `The project delivered a stronger brand identity, boosted social engagement by over 40%, and generated consistent high-quality leads.`,
      relatedProjects: ['Designing a Mental Wellness App for College Students', 'Designing a Mental Wellness App for College Students'],
      imageUrl: 'assets/images/project-image.png',
      imageView: 'assets/images/project-view-image.png',
      logoImg: 'assets/images/logo-dark.png',
      tags: ["NAGGW", "Maryland, USA"]
    },
     {
      id: 2,
      title: 'Redesigning a Smart Grocery Shop',
      viewTitle: 'Redesigning a Smart Grocery Shop',
      description: `We partnered with Grand Equity Properties to strengthen their brand presence and digital footprint. 
      Our team crafted a distinct visual identity that reflected trust, sophistication, and modern real estate values.`,
      client: 'National Agency for the Great Green Wall',
      location: 'Maryland, USA',
      completionDate: '2024',
      projectType: 'Web Design – UI/UX',
      technologies: ['Angular', 'Bootstrap', 'Node.js'],
      overview: `Urban professionals often juggle tight schedules, long work hours, and limited time for meal planning or grocery shopping. 
      This project aims to design a mobile-first smart grocery app that streamlines the shopping process—from list creation to checkout—using automation, 
      personalization, and clean, intuitive interfaces. The solution will reduce decision fatigue, save time, and support healthier, budget-friendly food choices.`,
      objectives: [
        'Improve efficiency by reducing time spent planning',
        'Personalization: Offer AI-driven suggestions based on past behavior, dietary needs, and budget.',
        'Support Smart Living: Integrate features that work across devices (e.g., smartwatch or voice assistant).',
        'Enhance UX: Create a seamless, low-friction interface for list-making, store navigation, and ordering.',
        'Sustainable Choices: Encourage eco-friendly practices like reusable bag reminders or low-waste product suggestions.'
      ],
      methodology: `The methodology involved user research, competitive analysis, wireframing, UI design, and 
      usability testing to create and refine a smart grocery shopping app tailored to urban professionals.`,
      results: `The redesigned app helped users shop faster, feel more organized, and better manage their grocery budget, 
      with most finding it easier to use than existing apps.`,
      relatedProjects: ['Designing a Mental Wellness App for College Students', 'Designing a Mental Wellness App for College Students'],
      imageUrl: 'assets/images/project-image.png',
      imageView: 'assets/images/project-view-image.png',
      logoImg: 'assets/images/logo-dark.png',
      tags: ["NAGGW", "Maryland, USA"]
    },
    {
      id: 3,
      title: 'Website Management',
      viewTitle: 'Smart Design, Smarter Growth: The Bars Realtor Story',
      client: 'The Bars Realtor',
      description: `We partnered with The Bars Realtor to strengthen their brand presence and digital footprint. 
      Our team crafted a distinct visual identity that reflected trust, sophistication, and modern real estate values.`,
      location: 'Abuja, Nigeria',
      completionDate: '2025',
      projectType: 'Web Design – UI/UX',
      technologies: ['Angular', 'Bootstrap', 'Node.js'],
      overview: `Urban professionals often juggle tight schedules, long work hours, and limited time for meal planning or grocery shopping. 
      This project aims to design a mobile-first smart grocery app that streamlines the shopping process—from list creation to checkout—using automation, 
      personalization, and clean, intuitive interfaces. The solution will reduce decision fatigue, save time, and support healthier, budget-friendly food choices.`,
      objectives: [
        'Improve efficiency by reducing time spent planning',
        'Personalization: Offer AI-driven suggestions based on past behavior, dietary needs, and budget.',
        'Support Smart Living: Integrate features that work across devices (e.g., smartwatch or voice assistant).',
        'Enhance UX: Create a seamless, low-friction interface for list-making, store navigation, and ordering.',
        'Sustainable Choices: Encourage eco-friendly practices like reusable bag reminders or low-waste product suggestions.'
      ],
      methodology: `The methodology involved user research, competitive analysis, wireframing, UI design, and 
      usability testing to create and refine a smart grocery shopping app tailored to urban professionals.`,
      results: `The redesigned app helped users shop faster, feel more organized, and better manage their grocery budget, 
      with most finding it easier to use than existing apps.`,
      relatedProjects: ['Designing a Mental Wellness App for College Students', 'Designing a Mental Wellness App for College Students'],
      imageUrl: 'assets/images/project-image.png',
      imageView: 'assets/images/project-view-image.png',
      logoImg: 'assets/images/logo-dark.png',
      tags: ["Realtor", "Abuja, Nigeria"]
    },
  ];

  getProjects(): Project[] {
    return this.projects;
  }

  getProjectById(id: number): Project | undefined {
    return this.projects.find(p => p.id === id);
  }
}
