import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageShell } from '../../components/page-shell/page-shell';

@Component({
  selector: 'app-not-found-page',
  imports: [PageShell, RouterLink],
  templateUrl: './not-found-page.html',
  styleUrl: './not-found-page.scss',
})
export class NotFoundPage {}
