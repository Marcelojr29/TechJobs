import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, DashboardMetric } from '../../core/services/api.service';
import { CardStatsComponent } from '../../shared/components/card-stats/card-stats.component';
import { AppLayoutComponent } from '../../shared/components/app-layout/app-layout.component';
import { SkeletonComponent } from '../../shared/components/ui/skeleton/skeleton.component';
import { LucideAngularModule, TrendingUp, Target, ClipboardList, Check, Clock, Sparkles } from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CardStatsComponent, AppLayoutComponent, SkeletonComponent, LucideAngularModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  // Signals para controle de estado local
  metrics = signal<DashboardMetric[]>([]);
  loading = signal<boolean>(false);

  // Lucide icons
  readonly TrendingUp = TrendingUp;
  readonly Target = Target;
  readonly ClipboardList = ClipboardList;
  readonly Check = Check;
  readonly Clock = Clock;
  readonly Sparkles = Sparkles;

  // Dados para gráficos
  candidatesPerMonth = signal([
    { month: 'Jan', value: 12 },
    { month: 'Fev', value: 18 },
    { month: 'Mar', value: 15 },
    { month: 'Abr', value: 22 },
    { month: 'Mai', value: 28 },
    { month: 'Jun', value: 25 }
  ]);

  statusDistribution = signal([
    { status: 'Aprovados', value: 45, color: '#10b981' },
    { status: 'Pendentes', value: 78, color: '#f59e0b' },
    { status: 'Rejeitados', value: 27, color: '#ef4444' }
  ]);

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadMetrics();
  }

  loadMetrics(): void {
    this.loading.set(true);

    this.apiService.getDashboardMetrics().subscribe({
      next: (data) => {
        this.metrics.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading metrics:', err);
        this.loading.set(false);
      }
    });
  }

  // Helper para calcular altura de barras no gráfico
  getBarHeight(value: number, max: number): number {
    return (value / max) * 100;
  }

  // Helper para calcular percentual no donut chart
  getPercentage(value: number, total: number): number {
    return Math.round((value / total) * 100);
  }
}
