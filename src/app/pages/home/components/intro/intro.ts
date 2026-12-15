import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SerifFont } from '../../../../directives/serif-font';
import { StyledButton } from "../../../../directives/styled-button";
import { PopupStore } from '../../../../store/popup-store';

@Component({
  selector: 'app-intro',
  imports: [SerifFont, StyledButton, RouterLink],
  templateUrl: './intro.html',
  styleUrl: './intro.scss',
})
export class Intro {
  private readonly popupStore = inject(PopupStore)

  protected readonly stack = [
    { label: 'Angular', icon: 'angular' },
    { label: 'Java', icon: 'java' },
    { label: 'C#', icon: 'csharp' },
    { label: 'C++', icon: 'cplusplus' },
    { label: 'Azure', icon: 'azure' },
    { label: 'Google Cloud', icon: 'googlecloud' },
  ];

  protected openContactPopup() {
    this.popupStore.openContactPopup();
  }
}
