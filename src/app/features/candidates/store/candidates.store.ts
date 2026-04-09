import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Candidate } from '../../../models/candidate.model';
import { ApiService } from '../../../core/services/api.service';

interface CandidatesState {
  candidates: Candidate[];
  loading: boolean;
  error: string | null;
}

const initialState: CandidatesState = {
  candidates: [],
  loading: false,
  error: null
};

/**
 * Store centralizada para gerenciar estado de candidatos usando RxJS
 */
@Injectable({
  providedIn: 'root'
})
export class CandidatesStore {
  private state$ = new BehaviorSubject<CandidatesState>(initialState);

  // Seletores públicos (observables)
  public candidates$ = new Observable<Candidate[]>(observer => {
    this.state$.subscribe(state => observer.next(state.candidates));
  });

  public loading$ = new Observable<boolean>(observer => {
    this.state$.subscribe(state => observer.next(state.loading));
  });

  public error$ = new Observable<string | null>(observer => {
    this.state$.subscribe(state => observer.next(state.error));
  });

  constructor(private apiService: ApiService) { }

  /**
   * Carrega candidatos da API
   */
  loadCandidates(): void {
    this.setState({ loading: true, error: null });

    this.apiService.getCandidates().subscribe({
      next: (candidates) => {
        this.setState({ candidates, loading: false });
      },
      error: (error) => {
        this.setState({
          loading: false,
          error: 'Erro ao carregar candidatos'
        });
        console.error('Error loading candidates:', error);
      }
    });
  }

  /**
   * Atualiza o estado (Pattern Imutável)
   */
  private setState(partial: Partial<CandidatesState>): void {
    this.state$.next({ ...this.state$.value, ...partial });
  }

  /**
   * Obtém snapshot do estado atual
   */
  getState(): CandidatesState {
    return this.state$.value;
  }
}
