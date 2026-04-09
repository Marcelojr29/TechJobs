import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type SpinnerSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-spinner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.scss']
})
export class SpinnerComponent {
  size = input<SpinnerSize>('md');
  message = input<string>('');
  fullscreen = input<boolean>(false);

  getSpinnerClasses(): string {
    return `spinner spinner-${this.size()}`;
  }
}
