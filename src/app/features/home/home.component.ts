import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AppLayoutComponent } from '../../shared/components/app-layout/app-layout.component';
import { LucideAngularModule, Users, LayoutDashboard, TrendingUp, Clock, Search, FileText, Zap, Briefcase, Building2, Calendar, BarChart3, Settings, User, Bell } from 'lucide-angular';

interface QuickAction {
  icon: any;
  title: string;
  description: string;
  route: string;
  color: string;
}

interface RecentStat {
  label: string;
  value: string;
  icon: any;
  color: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, AppLayoutComponent, LucideAngularModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  userName = signal<string>('Admin');
  loading = signal<boolean>(false);
  currentTime = signal<string>('');

  // Lucide icons
  readonly Users = Users;
  readonly LayoutDashboard = LayoutDashboard;
  readonly TrendingUp = TrendingUp;
  readonly Clock = Clock;
  readonly Search = Search;
  readonly FileText = FileText;
  readonly Zap = Zap;
  readonly Briefcase = Briefcase;
  readonly Building2 = Building2;
  readonly Calendar = Calendar;
  readonly BarChart3 = BarChart3;
  readonly Settings = Settings;
  readonly User = User;
  readonly Bell = Bell;

  quickActions: QuickAction[] = [
    {
      icon: Users,
      title: 'Gerenciar Candidatos',
      description: 'Visualize, filtre e gerencie todos os candidatos',
      route: '/candidates',
      color: '#3b82f6'
    },
    {
      icon: LayoutDashboard,
      title: 'Ver Dashboard',
      description: 'Acesse métricas e gráficos analíticos',
      route: '/dashboard',
      color: '#8b5cf6'
    },
    {
      icon: Briefcase,
      title: 'Vagas',
      description: 'Gerencie todas as vagas disponíveis',
      route: '/jobs',
      color: '#10b981'
    },
    {
      icon: Building2,
      title: 'Empresas',
      description: 'Visualize e gerencie empresas parceiras',
      route: '/companies',
      color: '#f59e0b'
    },
    {
      icon: Calendar,
      title: 'Entrevistas',
      description: 'Gerencie e acompanhe suas entrevistas',
      route: '/interviews',
      color: '#ec4899'
    },
    {
      icon: BarChart3,
      title: 'Relatórios',
      description: 'Analytics e métricas do sistema',
      route: '/reports',
      color: '#06b6d4'
    },
    {
      icon: Settings,
      title: 'Configurações',
      description: 'Personalize e configure o sistema',
      route: '/settings',
      color: '#64748b'
    },
    {
      icon: User,
      title: 'Meu Perfil',
      description: 'Gerencie suas informações pessoais',
      route: '/profile',
      color: '#8b5cf6'
    },
    {
      icon: Bell,
      title: 'Notificações',
      description: 'Acompanhe todas as suas notificações',
      route: '/notifications',
      color: '#f43f5e'
    }
  ];

  recentStats: RecentStat[] = [
    {
      label: 'Candidatos Ativos',
      value: '150',
      icon: Users,
      color: '#3b82f6'
    },
    {
      label: 'Pendentes Hoje',
      value: '12',
      icon: Clock,
      color: '#f59e0b'
    },
    {
      label: 'Aprovados Esta Semana',
      value: '8',
      icon: TrendingUp,
      color: '#10b981'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    const user = localStorage.getItem('user') || 'Admin';
    this.userName.set(user);
    this.updateTime();
    setInterval(() => this.updateTime(), 1000);
  }

  updateTime(): void {
    const now = new Date();
    const hours = now.getHours();
    const greeting = hours < 12 ? 'Bom dia' : hours < 18 ? 'Boa tarde' : 'Boa noite';
    this.currentTime.set(greeting);
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}
