import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { AuthApiService } from '../../../services/api/auth.service';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly authApi = inject(AuthApiService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  
  protected email = '';
  protected password = '';
  protected rememberMe = false;

  
  protected readonly isLoading = signal(false);
  protected readonly hidePassword = signal(true);

  protected handleLogin(): void {
    const trimmedEmail = this.email.trim();

    
    if (!trimmedEmail || !this.password) {
      this.snackBar.open('Required email and password', 'Close', {
        duration: 3000,
      });
      return;
    }

    this.isLoading.set(true);

    
    this.authApi.login({ email: trimmedEmail, password: this.password }).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.snackBar.open('Login Success', 'Close', { duration: 2000 });

        
        setTimeout(() => {
          this.router.navigate(['/admin']);
        }, 500);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading.set(false);
        
        const errorMsg =
          (typeof err.error === 'string' ? err.error : null) ||
          err.error?.error ||
          err.error?.errors?.[0] ||
          err.error?.message ||
          'Login fail. check information';

        this.snackBar.open(errorMsg, 'Close', { duration: 3000 });
      },
    });
  }
}