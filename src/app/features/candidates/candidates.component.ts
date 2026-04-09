import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CandidatesStore } from './store/candidates.store';
import { Candidate, Status } from '../../models/candidate.model';
import { FilterPipe } from '../../shared/pipes/filter.pipe';
import { AppLayoutComponent } from '../../shared/components/app-layout/app-layout.component';
import { InputComponent } from '../../shared/components/ui/input/input.component';
import { BadgeComponent } from '../../shared/components/ui/badge/badge.component';
import { SkeletonComponent } from '../../shared/components/ui/skeleton/skeleton.component';
import { ButtonComponent } from '../../shared/components/ui/button/button.component';
import { LucideAngularModule, ChevronUp, ChevronDown, ChevronsUpDown, Filter, Search, Download, Plus, Eye, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-angular';

type SortDirection = 'asc' | 'desc' | null;
type SortColumn = 'id' | 'name' | 'role' | 'status' | null;

@Component({
  selector: 'app-candidates',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FilterPipe,
    AppLayoutComponent,
    InputComponent,
    BadgeComponent,
    SkeletonComponent,
    ButtonComponent,
    LucideAngularModule
  ],
  templateUrl: './candidates.component.html',
  styleUrl: './candidates.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush // Performance otimizada
})
export class CandidatesComponent implements OnInit {
  candidates$ = this.store.candidates$;
  loading$ = this.store.loading$;

  searchTerm: string = '';

  // Paginação
  currentPage: number = 1;
  itemsPerPage: number = 5;

  // Ordenação
  sortColumn: SortColumn = null;
  sortDirection: SortDirection = null;

  // Filtros
  selectedRoles: string[] = [];
  selectedStatus: 'all' | Status = 'all';
  availableRoles: string[] = [];
  showRoleFilter: boolean = false;
  showStatusFilter: boolean = false;

  // Enum disponível no template
  Status = Status;

  // Math disponível no template
  Math = Math;

  // Lucide icons
  readonly ChevronUp = ChevronUp;
  readonly ChevronDown = ChevronDown;
  readonly ChevronsUpDown = ChevronsUpDown;
  readonly Filter = Filter;
  readonly Search = Search;
  readonly Download = Download;
  readonly Plus = Plus;
  readonly Eye = Eye;
  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;

  constructor(
    public store: CandidatesStore,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.store.loadCandidates();

    // Extrair cargos únicos para o filtro
    this.candidates$.subscribe(candidates => {
      const roles = candidates.map(c => c.role);
      this.availableRoles = Array.from(new Set(roles)).sort();
      this.cdr.markForCheck();
    });
  }

  /**
   * TrackBy function para otimização do *ngFor
   * Evita re-renderização desnecessária dos itens
   */
  trackById(index: number, item: Candidate): number {
    return item.id;
  }

  /**
   * Aplica todos os filtros e ordenação
   */
  getFilteredAndSortedCandidates(candidates: Candidate[]): Candidate[] {
    let filtered = [...candidates];

    // Filtro por cargos
    if (this.selectedRoles.length > 0) {
      filtered = filtered.filter(c => this.selectedRoles.includes(c.role));
    }

    // Filtro por status
    if (this.selectedStatus !== 'all') {
      filtered = filtered.filter(c => c.status === this.selectedStatus);
    }

    // Ordenação customizada quando "all" status está selecionado
    if (this.selectedStatus === 'all' && this.sortColumn === null) {
      filtered = this.sortByStatusPriority(filtered);
    } else if (this.sortColumn) {
      filtered = this.sortCandidates(filtered);
    }

    return filtered;
  }

  /**
   * Ordena candidatos por status prioritário (Pending > Approved > Rejected)
   */
  sortByStatusPriority(candidates: Candidate[]): Candidate[] {
    const statusOrder = {
      [Status.Pending]: 1,
      [Status.Approved]: 2,
      [Status.Rejected]: 3
    };

    return [...candidates].sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
  }

  /**
   * Ordena candidatos pela coluna selecionada
   */
  sortCandidates(candidates: Candidate[]): Candidate[] {
    if (!this.sortColumn || !this.sortDirection) return candidates;

    return [...candidates].sort((a, b) => {
      let aValue: any = a[this.sortColumn!];
      let bValue: any = b[this.sortColumn!];

      // Comparação especial para strings
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      let comparison = 0;
      if (aValue > bValue) comparison = 1;
      if (aValue < bValue) comparison = -1;

      return this.sortDirection === 'asc' ? comparison : -comparison;
    });
  }

  /**
   * Altera ordenação de coluna
   */
  toggleSort(column: SortColumn): void {
    if (this.sortColumn === column) {
      // Ciclo: asc -> desc -> null
      if (this.sortDirection === 'asc') {
        this.sortDirection = 'desc';
      } else if (this.sortDirection === 'desc') {
        this.sortColumn = null;
        this.sortDirection = null;
      }
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.currentPage = 1;
    this.cdr.markForCheck();
  }

  /**
   * Retorna ícone de ordenação para coluna
   */
  getSortIcon(column: SortColumn): any {
    if (this.sortColumn !== column) return this.ChevronsUpDown;
    return this.sortDirection === 'asc' ? this.ChevronUp : this.ChevronDown;
  }

  /**
   * Toggle seleção de cargo
   */
  toggleRole(role: string): void {
    const index = this.selectedRoles.indexOf(role);
    if (index > -1) {
      this.selectedRoles.splice(index, 1);
    } else {
      this.selectedRoles.push(role);
    }
    this.currentPage = 1;
    this.cdr.markForCheck();
  }

  /**
   * Verifica se cargo está selecionado
   */
  isRoleSelected(role: string): boolean {
    return this.selectedRoles.includes(role);
  }

  /**
   * Limpa filtro de cargos
   */
  clearRoleFilter(): void {
    this.selectedRoles = [];
    this.currentPage = 1;
    this.cdr.markForCheck();
  }

  /**
   * Altera filtro de status
   */
  setStatusFilter(status: 'all' | Status): void {
    this.selectedStatus = status;
    this.currentPage = 1;
    this.showStatusFilter = false;
    this.cdr.markForCheck();
  }

  /**
   * Limpa todos os filtros
   */
  clearFilters(): void {
    this.selectedRoles = [];
    this.selectedStatus = 'all';
    this.sortColumn = null;
    this.sortDirection = null;
    this.currentPage = 1;
    this.cdr.markForCheck();
  }

  /**
   * Conta filtros ativos
   */
  getActiveFiltersCount(): number {
    let count = 0;
    if (this.selectedRoles.length > 0) count++;
    if (this.selectedStatus !== 'all') count++;
    return count;
  }

  /**
   * Retorna os candidatos paginados
   */
  getPaginatedCandidates(candidates: Candidate[]): Candidate[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return candidates.slice(startIndex, endIndex);
  }

  /**
   * Calcula o total de páginas
   */
  getTotalPages(candidates: Candidate[]): number {
    return Math.ceil(candidates.length / this.itemsPerPage);
  }

  /**
   * Navega entre páginas
   */
  goToPage(page: number, totalPages: number): void {
    if (page >= 1 && page <= totalPages) {
      this.currentPage = page;
    }
  }

  /**
   * Retorna array de números para paginação
   */
  getPageNumbers(total: number): number[] {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  /**
   * Retorna classe CSS baseada no status
   */
  getStatusClass(status: Status): string {
    const statusMap = {
      [Status.Approved]: 'status-approved',
      [Status.Pending]: 'status-pending',
      [Status.Rejected]: 'status-rejected'
    };
    return statusMap[status];
  }

  /**
   * Mapeia status para variante de badge
   */
  getStatusBadgeVariant(status: Status): 'success' | 'warning' | 'danger' {
    const variantMap = {
      [Status.Approved]: 'success' as const,
      [Status.Pending]: 'warning' as const,
      [Status.Rejected]: 'danger' as const
    };
    return variantMap[status];
  }

  /**
   * Reseta para página 1 quando busca muda
   */
  onSearchChange(): void {
    this.currentPage = 1;
  }
}
