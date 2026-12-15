import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouteSeo, SITE_URL } from './site';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT)
  private readonly meta = inject(Meta)
  private readonly titleService = inject(Title)

  public update(title: string, seo: RouteSeo | undefined) {
    this.titleService.setTitle(title);

    if (!seo) {
      return;
    }

    const url = this.absoluteUrl(seo.path);

    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: seo.description });

    if (seo.noindex) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
      this.setCanonical(null);
    } else {
      this.meta.removeTag('name="robots"');
      this.setCanonical(url);
    }
  }

  private absoluteUrl(path: string): string {
    return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  }

  private setCanonical(url: string | null) {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!url) {
      link?.remove();
      return;
    }

    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }

    link.setAttribute('href', url);
  }
}
