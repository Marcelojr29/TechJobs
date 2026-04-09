import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Serviço genérico para operações HTTP reutilizáveis
 * Fornece métodos CRUD padrão que podem ser estendidos por outros serviços
 */
@Injectable({
  providedIn: 'root'
})
export class GenericService {
  protected apiUrl: string = environment.apiUrl;
  protected apiTimeout: number = environment.apiTimeout;

  constructor(protected http: HttpClient) {}

  /**
   * GET request genérico
   */
  protected get<T>(endpoint: string, params?: any): Observable<T> {
    const httpParams = this.buildParams(params);
    return this.http.get<T>(`${this.apiUrl}/${endpoint}`, { params: httpParams })
      .pipe(
        timeout(this.apiTimeout),
        catchError(this.handleError)
      );
  }

  /**
   * POST request genérico
   */
  protected post<T>(endpoint: string, body: any): Observable<T> {
    return this.http.post<T>(`${this.apiUrl}/${endpoint}`, body)
      .pipe(
        timeout(this.apiTimeout),
        catchError(this.handleError)
      );
  }

  /**
   * PUT request genérico
   */
  protected put<T>(endpoint: string, body: any): Observable<T> {
    return this.http.put<T>(`${this.apiUrl}/${endpoint}`, body)
      .pipe(
        timeout(this.apiTimeout),
        catchError(this.handleError)
      );
  }

  /**
   * PATCH request genérico
   */
  protected patch<T>(endpoint: string, body: any): Observable<T> {
    return this.http.patch<T>(`${this.apiUrl}/${endpoint}`, body)
      .pipe(
        timeout(this.apiTimeout),
        catchError(this.handleError)
      );
  }

  /**
   * DELETE request genérico
   */
  protected delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${this.apiUrl}/${endpoint}`)
      .pipe(
        timeout(this.apiTimeout),
        catchError(this.handleError)
      );
  }

  /**
   * Constrói HttpParams a partir de um objeto
   */
  protected buildParams(params?: any): HttpParams {
    let httpParams = new HttpParams();

    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key].toString());
        }
      });
    }

    return httpParams;
  }

  /**
   * Handler de erros centralizado
   */
  protected handleError(error: any): Observable<never> {
    let errorMessage = 'Ocorreu um erro na requisição';

    if (error.error instanceof ErrorEvent) {
      // Erro do lado do cliente
      errorMessage = `Erro: ${error.error.message}`;
    } else {
      // Erro do lado do servidor
      errorMessage = `Código: ${error.status}\nMensagem: ${error.message}`;
    }

    if (environment.enableDebug) {
      console.error('GenericService Error:', error);
    }

    return throwError(() => new Error(errorMessage));
  }

  /**
   * Log condicional baseado no environment
   */
  protected log(message: string, data?: any): void {
    if (environment.enableDebug) {
      console.log(`[${environment.name.toUpperCase()}] ${message}`, data || '');
    }
  }
}
