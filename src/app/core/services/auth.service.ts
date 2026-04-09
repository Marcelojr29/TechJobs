import { Injectable } from '@angular/core';
import { Observable, of, throwError, delay } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router: Router) { }

  /**
   * Simula login com credenciais fake
   * Usuário: admin | Senha: admin123
   */
  login(username: string, password: string): Observable<{ token: string, user: string }> {
    // Simula delay de rede
    if (username === 'admin' && password === 'admin123') {
      return of({
        token: 'fake-jwt-token-' + Date.now(),
        user: username
      }).pipe(delay(500));
    }
    return throwError(() => new Error('Invalid credentials')).pipe(delay(500));
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
