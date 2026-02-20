import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private projects: Project[] = [
    {
      id: 1,
      title: 'Skyline Residence',
      location: 'New York, USA',
      year: 2023,
      category: 'Residential',
      description: 'A modern residential tower featuring clean lines and expansive glass facades, designed to maximize natural light and panoramic city views. The building incorporates sustainable materials and energy-efficient systems.',
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'
      ],
      architect: 'Studio Modern',
      area: '45,000 sq ft'
    },
    {
      id: 2,
      title: 'Wave Cultural Center',
      location: 'Dubai, UAE',
      year: 2024,
      category: 'Cultural',
      description: 'An iconic cultural center with flowing, wave-like forms that challenge traditional architectural boundaries. The design creates a dynamic space for art exhibitions and performances.',
      imageUrl: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200&q=80',
        'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80'
      ],
      architect: 'Arch Vision',
      area: '120,000 sq ft'
    },
    {
      id: 3,
      title: 'Glass Pavilion',
      location: 'Tokyo, Japan',
      year: 2023,
      category: 'Commercial',
      description: 'A transparent pavilion that blurs the boundaries between interior and exterior spaces. The minimalist design emphasizes the beauty of simplicity and natural materials.',
      imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80'
      ],
      architect: 'Minimal Studio',
      area: '8,500 sq ft'
    },
    {
      id: 4,
      title: 'Urban Forest Tower',
      location: 'Singapore',
      year: 2024,
      category: 'Mixed Use',
      description: 'A groundbreaking vertical forest concept integrating nature into urban living. Over 1,000 trees and 20,000 plants create a living, breathing ecosystem within the building.',
      imageUrl: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80'
      ],
      architect: 'Green Architects',
      area: '280,000 sq ft'
    },
    {
      id: 5,
      title: 'Geometric Museum',
      location: 'London, UK',
      year: 2023,
      category: 'Cultural',
      description: 'A striking museum featuring bold geometric forms and angular facades. The interior spaces create unique galleries with dramatic natural lighting.',
      imageUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1200&q=80'
      ],
      architect: 'Form + Function',
      area: '95,000 sq ft'
    },
    {
      id: 6,
      title: 'Coastal Villa',
      location: 'Malibu, USA',
      year: 2024,
      category: 'Residential',
      description: 'A luxurious coastal residence designed to embrace ocean views while providing privacy and comfort. The open-plan design seamlessly connects indoor and outdoor living.',
      imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80'
      ],
      architect: 'Coastal Design',
      area: '12,000 sq ft'
    }
  ];

  getProjects(): Project[] {
    return this.projects;
  }

  getProjectById(id: number): Project | undefined {
    return this.projects.find(p => p.id === id);
  }
}
