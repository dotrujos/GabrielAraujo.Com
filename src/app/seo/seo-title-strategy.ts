import { inject, Injectable } from '@angular/core';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SeoService } from './seo.service';

// o Angular chama updateTitle a cada navegação concluída, inclusive no prerender;
// aproveitamos o gancho para atualizar todos os metadados junto com o título
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly seo = inject(SeoService)

  override updateTitle(snapshot: RouterStateSnapshot) {
    let route = snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }

    this.seo.update(this.buildTitle(snapshot) ?? '', route.data['seo']);
  }
}
