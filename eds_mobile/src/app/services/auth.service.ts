import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { StorageService } from './storage.service';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/v1';
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;
  private cachedToken: string | null = null;

  constructor(
    private http: HttpClient,
    private storage: StorageService
  ) {
    this.currentUserSubject = new BehaviorSubject<User | null>(null);
    this.currentUser = this.currentUserSubject.asObservable();
    this.initializeAuth();
  }

  private async initializeAuth(): Promise<void> {
    try {
      const storedUser = await this.storage.get('user');
      const storedToken = await this.storage.get('token');

      if (storedUser) {
        this.currentUserSubject.next(storedUser);
      }
      if (storedToken) {
        this.cachedToken = storedToken;
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
    }
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, { email, password })
      .pipe(map(response => {
        console.log('🔐 AuthService received response:', response);
        // Check if login was successful (either response.success or presence of user and token)
        if ((response.success && response.user) || (response.user && response.token)) {
          console.log('🔐 Storing user data and updating subject...');
          // Update the subject immediately for synchronous access
          this.currentUserSubject.next(response.user);
          // Store data asynchronously
          this.storeUserData(response.user, response.token);
          console.log('🔐 Current user updated:', this.currentUserSubject.value);
        }
        return response;
      }));
  }

  private async storeUserData(user: User, token?: string): Promise<void> {
    try {
      await this.storage.set('user', user);
      if (token) {
        await this.storage.set('token', token);
        this.cachedToken = token;
      }
    } catch (error) {
      console.error('Error storing user data:', error);
    }
  }

  async logout(): Promise<void> {
    try {
      await this.storage.remove('user');
      await this.storage.remove('token');
      this.cachedToken = null;
      this.currentUserSubject.next(null);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/forgot-password`, { email });
  }

  resetPassword(token: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/reset-password`, { token, newPassword });
  }

  isAuthenticated(): boolean {
    return !!this.currentUserValue;
  }

  isAdmin(): boolean {
    return this.currentUserValue?.role === 'admin';
  }

  isFaculty(): boolean {
    return this.currentUserValue?.role === 'faculty';
  }

  getToken(): string | null {
    return this.cachedToken;
  }

  async refreshToken(): Promise<string | null> {
    try {
      const token = await this.storage.get('token');
      this.cachedToken = token;
      return token;
    } catch (error) {
      console.error('Error refreshing token:', error);
      return null;
    }
  }
}
