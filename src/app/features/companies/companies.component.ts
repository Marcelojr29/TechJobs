import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonComponent } from '../../shared/components/ui/skeleton/skeleton.component';
import { AppLayoutComponent } from '../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-companies',
  standalone: true,
  imports: [CommonModule, SkeletonComponent, AppLayoutComponent],
  templateUrl: './companies.component.html',
  styleUrl: './companies.component.scss'
})
export class CompaniesComponent {
  isLoading = signal(true);
  // Skeleton permanece rodando para simulação
}
