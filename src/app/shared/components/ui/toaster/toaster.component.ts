import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../../core/services/toast.service';
import { LucideAngularModule, CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-angular';

@Component({
  selector: 'ui-toaster',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './toaster.component.html',
  styleUrls: ['./toaster.component.scss']
})
export class ToasterComponent {
  toastService = inject(ToastService);

  // Lucide icons
  readonly CheckCircle = CheckCircle;
  readonly XCircle = XCircle;
  readonly AlertTriangle = AlertTriangle;
  readonly Info = Info;

  getToastClasses(type: string): string {
    return `toast toast-${type}`;
  }

  getIcon(type: string): any {
    const icons = {
      success: this.CheckCircle,
      error: this.XCircle,
      warning: this.AlertTriangle,
      info: this.Info
    };
    return icons[type as keyof typeof icons] || this.Info;
  }
}
