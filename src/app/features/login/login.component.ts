import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../shared/components/ui/button/button.component';
import { InputComponent } from '../../shared/components/ui/input/input.component';
import { LucideAngularModule, User, Lock, Rocket, Check } from 'lucide-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, ButtonComponent, InputComponent, LucideAngularModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  loading: boolean = false;

  // Lucide icons
  readonly User = User;
  readonly Lock = Lock;
  readonly Rocket = Rocket;
  readonly Check = Check;

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastService: ToastService
  ) {}

  onSubmit() {
    if (!this.username || !this.password) {
      this.toastService.warning('Por favor, preencha todos os campos');
      return;
    }

    this.loading = true;

    this.authService.login(this.username, this.password).subscribe({
      next: (response: any) => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', response.user);
        this.toastService.success('Login realizado com sucesso!');
        setTimeout(() => {
          this.router.navigate(['/home']);
        }, 500);
      },
      error: (err: any) => {
        this.loading = false;
        this.toastService.error('Credenciais inválidas. Tente: admin/admin123');
        console.error('Login Failed', err);
      }
    });
  }
}
