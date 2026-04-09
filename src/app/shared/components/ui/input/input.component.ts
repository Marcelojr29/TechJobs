import { Component, input, output, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';

export type InputType = 'text' | 'password' | 'email' | 'number' | 'search' | 'tel' | 'url';

@Component({
  selector: 'ui-input',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss']
})
export class InputComponent {
  value = model<string>('');

  id = input<string>('');
  type = input<InputType>('text');
  label = input<string>('');
  placeholder = input<string>('');
  icon = input<string>('');
  lucideIcon = input<any>();
  error = input<string>('');
  hint = input<string>('');
  disabled = input<boolean>(false);
  required = input<boolean>(false);

  blurred = output<void>();

  getInputClasses(): string {
    return (this.icon() || this.lucideIcon()) ? 'has-icon' : '';
  }

  onBlur(): void {
    this.blurred.emit();
  }
}
