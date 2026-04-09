import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type SkeletonVariant = 'text' | 'card' | 'table' | 'chart' | 'list' | 'avatar' | 'button';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss']
})
export class SkeletonComponent {
  variant = input<SkeletonVariant>('text');
  rows = input<number>(5); // Para table e list
  height = input<string>(''); // Altura customizada
  width = input<string>(''); // Largura customizada
  count = input<number>(1); // Quantos skeletons renderizar

  // Math disponível no template
  Math = Math;

  // Gera array para loops
  getArray(length: number): number[] {
    return Array.from({ length }, (_, i) => i);
  }

  // Gera altura aleatória para barras de gráfico
  getRandomHeight(): number {
    return Math.random() * 60 + 40;
  }
}
