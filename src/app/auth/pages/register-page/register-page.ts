import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '@auth/services/auth.service';

@Component({
  selector: 'app-register-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './register-page.html',
  styleUrls: ['./register-page.scss'],
})
export class RegisterPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  nombre = signal('');
  usuario = signal('');
  email = signal('');
  password = signal('');
  error = signal('');

  onSubmit(): void {
    this.error.set('');
    const success = this.authService.register(
      this.usuario(),
      this.email(),
      this.password(),
      this.nombre()
    );
    if (success) {
      this.router.navigate(['/auth/login']);
    } else {
      this.error.set('El usuario o email ya existe');
    }
  }
}
