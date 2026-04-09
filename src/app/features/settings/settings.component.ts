import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonComponent } from '../../shared/components/ui/skeleton/skeleton.component';
import { AppLayoutComponent } from '../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, SkeletonComponent, AppLayoutComponent],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {
  isLoading = signal(true);
  // Skeleton permanece rodando para simulação
}
