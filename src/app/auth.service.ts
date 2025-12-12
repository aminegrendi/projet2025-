import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/auth/login';

  login(email: string, password: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    const body = { email, password };
    
    console.log('📤 Envoi requête à:', this.apiUrl);
    
    return this.http.post(this.apiUrl, body, { headers }).pipe(
      catchError(error => {
        console.error('❌ Erreur HTTP:', error);
        throw error;
      })
    );
  }
}