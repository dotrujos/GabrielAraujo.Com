import { Directive } from '@angular/core';

// O visual vive em `.styled-btn` (styles.scss): inline style não permite
// :hover nem :focus-visible, e o botão precisa de estados.
@Directive({
  selector: '[styledButton]',
  host: { class: 'styled-btn' },
})
export class StyledButton {}
