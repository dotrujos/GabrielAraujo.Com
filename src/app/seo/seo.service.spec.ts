import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { routes } from '../app.routes';
import { SeoService } from './seo.service';
import { RouteSeo } from './site';

describe('SeoService', () => {
  let service: SeoService;
  let meta: Meta;
  let doc: Document;

  const canonical = () => doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href');
  const content = (selector: string) => meta.getTag(selector)?.content;

  beforeEach(() => {
    service = TestBed.inject(SeoService);
    meta = TestBed.inject(Meta);
    doc = TestBed.inject(DOCUMENT);
    doc.head.querySelector('link[rel="canonical"]')?.remove();
  });

  it('aponta canonical e og:url para a própria rota (/about)', () => {
    service.update('Sobre mim | Gabriel Araújo', { path: '/about', description: 'desc sobre' });

    expect(canonical()).toBe('https://gabrielaraujo.com/about');
    expect(content('property="og:url"')).toBe('https://gabrielaraujo.com/about');
    expect(content('name="description"')).toBe('desc sobre');
    expect(content('property="og:title"')).toBe('Sobre mim | Gabriel Araújo');
  });

  it('troca canonical e og:url ao mudar de rota (/ e /projects), sem duplicar o link', () => {
    service.update('Home', { path: '/', description: 'home' });
    expect(canonical()).toBe('https://gabrielaraujo.com/');
    expect(content('property="og:url"')).toBe('https://gabrielaraujo.com/');

    service.update('Projetos', { path: '/projects', description: 'projetos' });
    expect(canonical()).toBe('https://gabrielaraujo.com/projects');
    expect(content('property="og:url"')).toBe('https://gabrielaraujo.com/projects');
    expect(doc.head.querySelectorAll('link[rel="canonical"]').length).toBe(1);
  });

  it('marca a página 404 como noindex, sem canonical, e limpa o noindex nas demais', () => {
    service.update('404', { path: '/not-found', description: 'nf', noindex: true });
    expect(content('name="robots"')).toBe('noindex');
    expect(canonical()).toBeUndefined();

    service.update('Home', { path: '/', description: 'home' });
    expect(content('name="robots"')).toBeUndefined();
    expect(canonical()).toBe('https://gabrielaraujo.com/');
  });
});

describe('metadados das rotas', () => {
  const seos = routes
    .map(route => ({ path: route.path, seo: route.data?.['seo'] as RouteSeo | undefined, title: route.title }))
    .filter(r => r.path !== '**');

  it('toda rota declara title e seo', () => {
    for (const r of seos) {
      expect(r.title, `title de "${r.path}"`).toBeTruthy();
      expect(r.seo, `seo de "${r.path}"`).toBeDefined();
    }
  });

  it('não repete description nem path entre rotas', () => {
    const descriptions = seos.map(r => r.seo!.description);
    const paths = seos.map(r => r.seo!.path);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    expect(new Set(paths).size).toBe(paths.length);
  });
});
