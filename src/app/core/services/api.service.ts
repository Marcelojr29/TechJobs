import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { Candidate, Status } from '../../models/candidate.model';
import { GenericService } from './generic.service';
import { environment } from '../../../environments/environment';
import { Users, CheckCircle, Clock, XCircle } from 'lucide-angular';

export interface DashboardMetric {
  title: string;
  value: number;
  icon: any; // Ícone lucide
  color: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService extends GenericService {

  constructor(http: HttpClient) {
    super(http);
    this.log('ApiService initialized');
  }

  /**
   * Retorna métricas mockadas do dashboard (KPIs)
   * TODO: Integrar com API real usando this.get<DashboardMetric[]>('dashboard/metrics')
   */
  getDashboardMetrics(): Observable<DashboardMetric[]> {
    const metrics: DashboardMetric[] = [
      { title: 'Total Candidatos', value: 150, icon: Users, color: '#3b82f6' },
      { title: 'Aprovados', value: 45, icon: CheckCircle, color: '#10b981' },
      { title: 'Pendentes', value: 78, icon: Clock, color: '#f59e0b' },
      { title: 'Rejeitados', value: 27, icon: XCircle, color: '#ef4444' }
    ];

    this.log('Loading dashboard metrics', metrics);
    return of(metrics).pipe(delay(800)); // Simula latência da API
  }

  /**
   * Retorna lista mockada de candidatos
   * TODO: Integrar com API real usando this.get<Candidate[]>('candidates')
   */
  getCandidates(): Observable<Candidate[]> {
    const candidates: Candidate[] = [
      { id: 1, name: 'Ana Silva', role: 'Frontend Developer', status: Status.Approved },
      { id: 2, name: 'Bruno Santos', role: 'Backend Developer', status: Status.Pending },
      { id: 3, name: 'Carlos Oliveira', role: 'Full Stack Developer', status: Status.Approved },
      { id: 4, name: 'Diana Costa', role: 'DevOps Engineer', status: Status.Rejected },
      { id: 5, name: 'Eduardo Lima', role: 'QA Engineer', status: Status.Pending },
      { id: 6, name: 'Fernanda Souza', role: 'UI/UX Designer', status: Status.Approved },
      { id: 7, name: 'Gabriel Alves', role: 'Data Analyst', status: Status.Pending },
      { id: 8, name: 'Helena Rodrigues', role: 'Product Manager', status: Status.Approved },
      { id: 9, name: 'Igor Fernandes', role: 'Mobile Developer', status: Status.Rejected },
      { id: 10, name: 'Julia Martins', role: 'Scrum Master', status: Status.Approved },
      { id: 11, name: 'Kevin Pereira', role: 'Cloud Architect', status: Status.Pending },
      { id: 12, name: 'Laura Nascimento', role: 'Security Analyst', status: Status.Approved },
      { id: 13, name: 'Marcelo Ribeiro', role: 'Tech Lead', status: Status.Pending },
      { id: 14, name: 'Natalia Carvalho', role: 'Business Analyst', status: Status.Rejected },
      { id: 15, name: 'Otavio Gomes', role: 'Database Admin', status: Status.Approved },
      { id: 16, name: 'Paula Ferreira', role: 'Frontend Developer', status: Status.Pending },
      { id: 17, name: 'Rafael Monteiro', role: 'Backend Developer', status: Status.Approved },
      { id: 18, name: 'Sabrina Castro', role: 'Full Stack Developer', status: Status.Pending },
      { id: 19, name: 'Thiago Barbosa', role: 'DevOps Engineer', status: Status.Rejected },
      { id: 20, name: 'Vanessa Dias', role: 'QA Engineer', status: Status.Approved }
    ];

    this.log('Loading candidates', { count: candidates.length });
    return of(candidates).pipe(delay(600)); // Simula latência da API
  }
}
