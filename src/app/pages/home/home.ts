import { Component, inject } from '@angular/core';
import { Intro } from "./components/intro/intro";
import { Projects } from "./components/projects/projects";
import { Photos } from "./components/photos/photos";
import { SerifFont } from '../../directives/serif-font';
import { StyledButton } from '../../directives/styled-button';
import { PopupStore } from '../../store/popup-store';

@Component({
  selector: 'app-home',
  imports: [Intro, Projects, Photos, SerifFont, StyledButton],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly popupStore = inject(PopupStore)

  protected openContactPopup() {
    this.popupStore.openContactPopup();
  }
}
