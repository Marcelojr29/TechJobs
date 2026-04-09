import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonComponent } from '../../shared/components/ui/skeleton/skeleton.component';
import { AppLayoutComponent } from '../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule, SkeletonComponent, AppLayoutComponent],
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.scss'
})
export class JobsComponent {
  isLoading = signal(true);
  // Skeleton permanece rodando para simulação
}
