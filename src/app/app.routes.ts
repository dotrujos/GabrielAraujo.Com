import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {
        path: 'about',
        title: 'Sobre mim | Gabriel Araújo',
        data: {
            seo: {
                path: '/about',
                description: 'Engenheiro de Software com atuação em Java e C#, cursando Ciência da Computação no Mackenzie. Experiência, tecnologias e trajetória de Gabriel Araújo.'
            }
        },
        loadComponent: () => import('./pages/about/about-page').then(m => m.AboutPage),
        pathMatch: 'full'
    },
    {
        path: 'projects',
        title: 'Projetos | Gabriel Araújo',
        data: {
            seo: {
                path: '/projects',
                description: 'Seleção de projetos de engenharia de software de Gabriel Araújo, da arquitetura à entrega.'
            }
        },
        loadComponent: () => import('./pages/projects/projects-page').then(m => m.ProjectsPage),
        pathMatch: 'full'
    },
    {
        path: 'hackathons',
        title: 'Hackatons | Gabriel Araújo',
        data: {
            seo: {
                path: '/hackathons',
                description: 'Hackatons e maratonas de programação em que Gabriel Araújo participou, com resultados e protótipos.'
            }
        },
        loadComponent: () => import('./pages/hackatons/hackatons-page').then(m => m.HackatonsPage),
        pathMatch: 'full'
    },
    {
        path: 'contributions',
        title: 'Contribuições | Gabriel Araújo',
        data: {
            seo: {
                path: '/contributions',
                description: 'Contribuições open source de Gabriel Araújo, como libcpr (C++) e CleanArch Enablers (Java).'
            }
        },
        loadComponent: () => import('./pages/contributions/contributions-page').then(m => m.ContributionsPage),
        pathMatch: 'full'
    },
    {
        path: '',
        title: 'Gabriel Araújo — Full Stack Developer',
        data: {
            seo: {
                path: '/',
                description: 'Gabriel Araújo, desenvolvedor full stack. Engenharia de software unindo tecnologia avançada, identidade e resiliência.'
            }
        },
        component: Home,
        pathMatch: 'full'
    },
    {
        path: 'not-found',
        title: 'Página não encontrada | Gabriel Araújo',
        data: { seo: { path: '/not-found', description: 'A página que você procura não existe ou foi movida.', noindex: true } },
        loadComponent: () => import('./pages/not-found/not-found-page').then(m => m.NotFoundPage),
        pathMatch: 'full'
    },
    {
        path: '**',
        title: 'Página não encontrada | Gabriel Araújo',
        data: { seo: { path: '/not-found', description: 'A página que você procura não existe ou foi movida.', noindex: true } },
        loadComponent: () => import('./pages/not-found/not-found-page').then(m => m.NotFoundPage)
    }
];
