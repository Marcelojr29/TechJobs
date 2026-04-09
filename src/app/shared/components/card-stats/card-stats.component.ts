import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

/**
 * Componente de card de estatísticas usando Signals do Angular 17+
 * Demonstra atualização granular e reatividade
 */
@Component({
  selector: 'app-card-stats',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './card-stats.component.html',
  styleUrl: './card-stats.component.scss'
})
export class CardStatsComponent {
  // Inputs como signals
  title = input.required<string>();
  value = input.required<number>();
  icon = input<any>(); // Aceita ícones lucide
  color = input<string>('#3b82f6');

  // Computed signal - recalcula automaticamente quando value muda
  formattedValue = computed(() => {
    const val = this.value();
    return val.toLocaleString('pt-BR');
  });

  // Computed para estilo dinâmico
  cardStyle = computed(() => ({
    'border-left': `4px solid ${this.color()}`
  }));

  // Computed para estilo do ícone
  iconStyle = computed(() => ({
    'color': this.color()
  }));
}
