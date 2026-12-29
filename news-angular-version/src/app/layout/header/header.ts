import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink } from '@angular/router';
import { AuthApiService } from '../../services/api/auth.service';
import { Weather } from './weather/weather';


@Component({
  imports: [Weather, MatDividerModule, MatIconModule, MatButtonModule, MatToolbarModule, RouterLink],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {

  protected readonly authService = inject(AuthApiService);
  private readonly router = inject(Router);

  protected titles = 'The most read Vietnamese newspaper';

  protected logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
