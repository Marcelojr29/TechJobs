import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { LucideAngularModule, Rocket, Home, LayoutDashboard, Users, Briefcase, Building2, Calendar, BarChart3, Settings, User, Bell, LogOut } from 'lucide-angular';

interface MenuItem {
  icon: any; // Ícone lucide
  label: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  private authService = inject(AuthService);

  public title: string = 'TechJobs';

  // Lucide icons
  readonly Rocket = Rocket;
  readonly Home = Home;
  readonly LayoutDashboard = LayoutDashboard;
  readonly Users = Users;
  readonly Briefcase = Briefcase;
  readonly Building2 = Building2;
  readonly Calendar = Calendar;
  readonly BarChart3 = BarChart3;
  readonly Settings = Settings;
  readonly User = User;
  readonly Bell = Bell;
  readonly LogOut = LogOut;

  menuItems = [
    { icon: Home, label: 'Home', route: '/home' },
    { icon: LayoutDashboard, label: 'Dashboard', route: '/dashboard' },
    { icon: Users, label: 'Candidatos', route: '/candidates' },
    { icon: Briefcase, label: 'Vagas', route: '/jobs' },
    { icon: Building2, label: 'Empresas', route: '/companies' },
    { icon: Calendar, label: 'Entrevistas', route: '/interviews' },
    { icon: BarChart3, label: 'Relatórios', route: '/reports' },
    { icon: Settings, label: 'Configurações', route: '/settings' },
    { icon: User, label: 'Perfil', route: '/profile' },
    { icon: Bell, label: 'Notificações', route: '/notifications' },
  ];

  getUserName(): string {
    return localStorage.getItem('user') || 'Usuário';
  }

  getUserInitials(): string {
    const name = this.getUserName();
    return name.slice(0, 2).toUpperCase();
  }

  logout(): void {
    this.authService.logout();
  }
}
