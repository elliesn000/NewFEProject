import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export type UserRole = 'ContentCreator' | 'MarketingManager' | 'SuperAdmin';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface RefreshRequest {
  token: string;
  refreshToken: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
}

const AUTH_TOKEN_KEY = 'auth_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.baseUrl}/auth`;

  private readonly loggedInSignal = signal<boolean>(!!this.getToken());
  private readonly roleSignal = signal<UserRole | null>(
    this.decodeRoleFromToken(this.getToken()),
  );

  readonly isLoggedIn = this.loggedInSignal.asReadonly();
  readonly userRole = this.roleSignal.asReadonly();


  readonly canCreateArticle = computed(() => {
    const role = this.roleSignal();
    return role === 'ContentCreator' || role === 'SuperAdmin';
  });

  readonly canEditArticle = computed(() => {
    const role = this.roleSignal();
    return role === 'ContentCreator' || role === 'SuperAdmin';
  });

  readonly canPublishArticle = computed(() => {
    const role = this.roleSignal();
    return role === 'MarketingManager' || role === 'SuperAdmin';
  });

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, request).pipe(
      tap((response) => {
        if (response.token && response.refreshToken) {
          this.saveTokens(response.token, response.refreshToken);
        }
      }),
    );
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, request).pipe(
      tap((response) => {
        if (response.token && response.refreshToken) {
          this.saveTokens(response.token, response.refreshToken);
        }
      }),
    );
  }

  refresh(request: RefreshRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/refresh`, request).pipe(
      tap((response) => {
        if (response.token && response.refreshToken) {
          this.saveTokens(response.token, response.refreshToken);
        }
      }),
    );
  }

  private saveTokens(token: string, refreshToken: string): void {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    this.loggedInSignal.set(true);
    this.roleSignal.set(this.decodeRoleFromToken(token));
  }

  getToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  logout(): void {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    this.loggedInSignal.set(false);
    this.roleSignal.set(null);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  hasRole(allowedRoles: UserRole[]): boolean {
    const role = this.roleSignal();
    return role !== null && allowedRoles.includes(role);
  }


  private decodeRoleFromToken(token: string | null): UserRole | null {
    if (!token) return null;
    try {
      const payloadBase64 = token.split('.')[1];
      if (!payloadBase64) return null;

      const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join(''),
      );

      const payload = JSON.parse(jsonPayload) as Record<string, unknown>;
    
      
      const rawRole =
        payload['role'] ??
        payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];

      const role = Array.isArray(rawRole) ? rawRole[0] : rawRole;
      return typeof role === 'string' ? (role as UserRole) : null;
    } catch {
      return null;
    }
  }
}