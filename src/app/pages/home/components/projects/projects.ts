import { Component } from '@angular/core';
import { ProjectItem } from '../../../../models/project-item';
import { ProjectList } from "../../../../components/project-list/project-list";

@Component({
  selector: 'app-projects',
  imports: [ProjectList],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects: ProjectItem[] = [
    { title: 'PROJETOS', link: '/projects' },
    { title: 'CONTRIBUIÇÕES', link: '/contributions' },
    { title: 'HACKATONS', link: '/hackathons' },
  ];
}
