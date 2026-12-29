import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthApiService, UserRole } from '../../services/api/auth.service';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return () => {
    const authService = inject(AuthApiService);
    const router = inject(Router);

    if (authService.hasRole(allowedRoles)) {
      return true;
    }

    return router.createUrlTree(['/admin']);
  };
};