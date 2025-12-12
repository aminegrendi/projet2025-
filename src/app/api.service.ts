import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = environment.apiUrl;
  private timeoutValue = environment.timeout || 5000; // en ms

  constructor(private http: HttpClient) { }

  // ===================== Headers =====================
  private getHeaders(withAuth: boolean = true): HttpHeaders {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    if (withAuth) {
      const token = localStorage.getItem('token');
      if (token) {
        headers = headers.set('Authorization', `Bearer ${token}`);
      }
    }

    return headers;
  }

  // ===================== Error Handler =====================
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Une erreur est survenue';

    if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      // Erreur côté serveur
      switch (error.status) {
        case 0:
          errorMessage = 'Impossible de se connecter au serveur';
          break;
        case 401:
          errorMessage = 'Email ou mot de passe incorrect';
          break;
        case 403:
          errorMessage = 'Accès non autorisé';
          break;
        case 404:
          errorMessage = 'Ressource non trouvée';
          break;
        case 500:
          errorMessage = 'Erreur interne du serveur';
          break;
        default:
          errorMessage = `Erreur ${error.status}: ${error.message}`;
      }
    }

    console.error('API Error:', errorMessage, error);
    return throwError(() => ({
      message: errorMessage,
      status: error.status,
      error: error.error
    }));
  }

  // ===================== Auth =====================
  login(email: string, password: string): Observable<any> {
    const url = `${this.baseUrl}/auth/login`;
    const body = { email, password };
    return this.http.post(url, body, { headers: this.getHeaders(false) })
      .pipe(timeout(this.timeoutValue), catchError(this.handleError));
  }

  register(userData: any): Observable<any> {
    const url = `${this.baseUrl}/auth/register`;
    return this.http.post(url, userData, { headers: this.getHeaders(false) })
      .pipe(timeout(this.timeoutValue), catchError(this.handleError));
  }

  saveUserData(token: string, user: any): void {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  getCurrentUser(): any {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // ===================== Users =====================
  getUsers(): Observable<any[]> {
    const url = `${this.baseUrl}/admin/users`;
    return this.http.get<any[]>(url, { headers: this.getHeaders() })
      .pipe(timeout(this.timeoutValue), catchError(this.handleError));
  }

  // ===================== Invernaderos =====================
  getInvernaderos(): Observable<any[]> {
    const url = `${this.baseUrl}/invernaderos`;
    return this.http.get<any[]>(url, { headers: this.getHeaders() })
      .pipe(timeout(this.timeoutValue), catchError(this.handleError));
  }

  getInvernaderoById(id: string): Observable<any> {
    const url = `${this.baseUrl}/invernaderos/${id}`;
    return this.http.get<any>(url, { headers: this.getHeaders() })
      .pipe(timeout(this.timeoutValue), catchError(this.handleError));
  }

  createInvernadero(data: any): Observable<any> {
    const url = `${this.baseUrl}/invernaderos`;
    return this.http.post(url, data, { headers: this.getHeaders() })
      .pipe(timeout(this.timeoutValue), catchError(this.handleError));
  }

  updateInvernadero(id: string, data: any): Observable<any> {
    const url = `${this.baseUrl}/invernaderos/${id}`;
    return this.http.put(url, data, { headers: this.getHeaders() })
      .pipe(timeout(this.timeoutValue), catchError(this.handleError));
  }

  deleteInvernadero(id: string): Observable<any> {
    const url = `${this.baseUrl}/invernaderos/${id}`;
    return this.http.delete(url, { headers: this.getHeaders() })
      .pipe(timeout(this.timeoutValue), catchError(this.handleError));
  }
}
