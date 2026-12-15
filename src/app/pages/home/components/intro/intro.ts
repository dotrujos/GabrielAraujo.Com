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
    { label: 'Angular', icon: 'devicon-angular-plain' },
    { label: 'Java', icon: 'devicon-java-plain' },
    { label: 'C#', icon: 'devicon-csharp-plain' },
    { label: 'C++', icon: 'devicon-cplusplus-plain' },
    { label: 'Azure', icon: 'devicon-azure-plain' },
    { label: 'Google Cloud', icon: 'devicon-googlecloud-plain' },
  ];

  protected openContactPopup() {
    this.popupStore.openContactPopup();
  }
}
