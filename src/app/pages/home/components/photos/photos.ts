import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StyledButton } from '../../../../directives/styled-button';

@Component({
  selector: 'app-photos',
  imports: [RouterLink, StyledButton],
  templateUrl: './photos.html',
  styleUrl: './photos.scss',
})
export class Photos {

}
