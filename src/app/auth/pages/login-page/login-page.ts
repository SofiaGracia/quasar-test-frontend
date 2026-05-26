import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '@auth/services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './login-page.html',
  styleUrls: ['./login-page.scss'],
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  usuario = signal('');
  password = signal('');
  error = signal('');

  onSubmit(): void {
    this.error.set('');
    const success = this.authService.login(this.usuario(), this.password());
    if (success) {
      this.router.navigate(['/projects']);
    } else {
      this.error.set('Credenciales inválidas');
    }
  }
}
