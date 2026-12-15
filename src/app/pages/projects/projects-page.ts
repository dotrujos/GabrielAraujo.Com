import { Component } from '@angular/core';
import { PageShell } from '../../components/page-shell/page-shell';
import { EntryList } from '../../components/entry-list/entry-list';
import { EmptyState } from '../../components/empty-state/empty-state';
import { PageEntry } from '../../models/page-entry';

@Component({
  selector: 'app-projects-page',
  imports: [PageShell, EntryList, EmptyState],
  templateUrl: './projects-page.html',
})
export class ProjectsPage {
  protected readonly entries: PageEntry[] = [
    {
      title: 'Conforma ARC',
      description: 'Em breve...',
      year: '2026',
      tags: ['Java']
    },
    {
      title: 'Velo',
      description: 'Rede social, Mapas e Eventos para ciclistas.',
      link: 'https://github.com/velo-project',
      year: '2025',
      tags: ['Swift', 'iOS', 'Java', 'Go', 'Google Cloud'],
    },
  ];
}
