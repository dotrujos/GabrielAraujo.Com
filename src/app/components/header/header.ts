import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SerifFont } from '../../directives/serif-font';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, SerifFont, ThemeToggle],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '[class.filled]': 'scrolled() || isMenuOpen()',
  },
})
export class Header {
  protected readonly isMenuOpen = signal<boolean>(false)
  // false só quando a página está no topo; aí o header fica sem fundo
  protected readonly scrolled = signal<boolean>(false)

  constructor() {
    this.onScroll();
  }

  @HostListener('window:scroll')
  protected onScroll() {
    this.scrolled.set(window.scrollY > 0);
  }

  protected toggleMenu() {
    this.isMenuOpen.update(isOpen => !isOpen);
  }

  protected closeMenu() {
    this.isMenuOpen.set(false);
  }
}
