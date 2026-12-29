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

  // Dữ liệu binding hai chiều với form
  protected email = '';
  protected password = '';
  protected rememberMe = false;

  // Trạng thái giao diện
  protected readonly isLoading = signal(false);
  protected readonly hidePassword = signal(true);

  protected handleLogin(): void {
    const trimmedEmail = this.email.trim();

    // 1. Kiểm tra dữ liệu đầu vào cơ bản
    if (!trimmedEmail || !this.password) {
      this.snackBar.open('Vui lòng nhập đầy đủ Email và Password.', 'Đóng', {
        duration: 3000,
      });
      return;
    }

    this.isLoading.set(true);

    // 2. Gọi API đăng nhập
    this.authApi.login({ email: trimmedEmail, password: this.password }).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.snackBar.open('Đăng nhập thành công!', 'Đóng', { duration: 2000 });

        // 3. Chuyển hướng vào trang quản trị sau 500ms giống bài hướng dẫn
        setTimeout(() => {
          this.router.navigate(['/admin']);
        }, 500);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading.set(false);
        // Lấy thông báo lỗi từ Backend (hỗ trợ cả dạng errors[] hoặc message)
        const errorMsg =
          err.error?.errors?.[0] ||
          err.error?.message ||
          'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.';

        this.snackBar.open(errorMsg, 'Đóng', { duration: 3000 });
      },
    });
  }
}