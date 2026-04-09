import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonComponent } from '../../shared/components/ui/skeleton/skeleton.component';
import { AppLayoutComponent } from '../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, SkeletonComponent, AppLayoutComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  isLoading = signal(true);
  // Skeleton permanece rodando para simulação
}
