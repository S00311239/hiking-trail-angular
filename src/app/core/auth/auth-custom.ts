
import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, switchMap, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  LoginUserDto,
  RegisterUserDto,
  User
} from '../interceptors/models/user';

@Injectable({ providedIn: 'root' })
export class AuthCustomService {

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly authUrl = `${environment.apiUri}/auth`;

  private readonly _token = signal<string | null>(null);
  private readonly _currentUser = signal<User | null>(null);

  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._token() !== null);

  private expiryTimer?: ReturnType<typeof setTimeout>;

  get token(): string | null {
    return this._token();
  }

  addUser(details: RegisterUserDto): Observable<User> {
    return this.http.post<User>(`${this.authUrl}/register`, details);
  }

  login(credentials: LoginUserDto): Observable<User> {
    return this.http.post<{ token: string }>(
      `${this.authUrl}/login`,
      credentials
    ).pipe(
      tap(response => {
        this._token.set(response.token);
        this.startExpiryTimer(response.token);
      }),
      switchMap(() => this.http.get<User>(`${this.authUrl}/me`)),
      tap(user => this._currentUser.set(user))
    );
  }

  logout(): void {
    if (this.expiryTimer) {
      clearTimeout(this.expiryTimer);
    }

    this._token.set(null);
    this._currentUser.set(null);
    void this.router.navigate(['/login']);
  }

  private startExpiryTimer(token: string): void {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiresAt = payload.exp * 1000;
      const delay = expiresAt - Date.now();

      if (this.expiryTimer) {
        clearTimeout(this.expiryTimer);
      }

      if (!Number.isFinite(expiresAt) || delay <= 0) {
        this.logout();
        return;
      }

      this.expiryTimer = setTimeout(() => this.logout(), delay);
    } catch {
      this.logout();
    }
  }
}
