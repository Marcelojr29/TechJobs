import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonComponent } from '../../shared/components/ui/skeleton/skeleton.component';
import { AppLayoutComponent } from '../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, SkeletonComponent, AppLayoutComponent],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.scss'
})
export class NotificationsComponent {
  isLoading = signal(true);
  // Skeleton permanece rodando para simulação
}
