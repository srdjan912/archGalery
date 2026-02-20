import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project.model';
import { trigger, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('0.6s ease-out', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class ProjectDetailComponent implements OnInit {
  project?: Project;
  relatedProjects: Project[] = [];

  constructor(
    private route: ActivatedRoute,
    private projectService: ProjectService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.project = this.projectService.getProjectById(id);
      
      if (this.project) {
        this.relatedProjects = this.projectService
          .getProjects()
          .filter(p => p.category === this.project!.category && p.id !== this.project!.id)
          .slice(0, 3);
      }
    });
  }
}
