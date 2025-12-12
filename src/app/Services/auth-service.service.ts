import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  private apiUrl = '/api/Auth'; // URL de votre API
  private tokenKey = 'authToken';
  private emailKey = 'authEmail';
  private userKey = 'userData';

  constructor(private http: HttpClient, private router: Router) { }

  // ============ MÉTHODES DE CONNEXION ============

  /**
   * Méthode de connexion principale
   */
  login(credentials: { email: string, password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((response: any) => {
        if (response.token) {
          this.saveToken(response.token);
          this.saveEmail(credentials.email);
          if (response.user) {
            this.saveUser(response.user);
          }
        }
      })
    );
  }

  /**
   * Méthode d'inscription
   */
  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  /**
   * Vérifier si l'utilisateur est connecté
   */
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // ============ GESTION DU TOKEN ============

  /**
   * Sauvegarder le token
   */
  async saveToken(token: string): Promise<void> {
    try {
      localStorage.setItem(this.tokenKey, token);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du token:', error);
      throw error;
    }
  }

  /**
   * Récupérer le token
   */
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // ============ GESTION DE L'EMAIL ============

  /**
   * Sauvegarder l'email
   */
  async saveEmail(email: string): Promise<void> {
    try {
      localStorage.setItem(this.emailKey, email);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde de l\'email:', error);
      throw error;
    }
  }

  /**
   * Récupérer l'email
   */
  getEmail(): string | null {
    return localStorage.getItem(this.emailKey);
  }

  // ============ GESTION DES DONNÉES UTILISATEUR ============

  /**
   * Sauvegarder les données utilisateur
   */
  saveUser(user: any): void {
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  /**
   * Récupérer les données utilisateur
   */
  getUser(): any {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  // ============ DÉCONNEXION ============

  /**
   * Déconnexion
   */
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.emailKey);
    localStorage.removeItem(this.userKey);
    this.router.navigate(['/login']);
  }

  // ============ REDIRECTIONS ============

  /**
   * Redirection après connexion réussie
   */
  redirectAfterLogin(): void {
    const user = this.getUser();
    
    // Logique de redirection selon le rôle
    if (user && user.role) {
      switch (user.role.toLowerCase()) {
        case 'admin':
          this.router.navigate(['/admin-dashboard']);
          break;
        case 'user':
          this.router.navigate(['/user-dashboard']);
          break;
        default:
          this.router.navigate(['/dashboard']);
      }
    } else {
      // Redirection par défaut
      this.router.navigate(['/dashboard']);
    }
  }

  /**
   * Redirection vers la page d'accueil
   */
  redirectToHome(): void {
    if (this.isLoggedIn()) {
      this.router.navigate(['/menu-invernaderos']); // Votre page d'accueil
    } else {
      this.router.navigate(['/login']);
    }
  }

  // ============ VÉRIFICATION DE SESSION ============

  /**
   * Vérifier et rafraîchir la session
   */
  checkSession(): boolean {
    const token = this.getToken();
    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }
    return true;
  }

  /**
   * Vérifier l'expiration du token (simplifié)
   */
  isTokenExpired(): boolean {
    // Implémentez la logique de vérification d'expiration si nécessaire
    return false;
  }

  // ============ REQUÊTES HTTP SÉCURISÉES ============

  /**
   * Obtenir les en-têtes d'authentification
   */
  getAuthHeaders(): { [header: string]: string } {
    const token = this.getToken();
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  }

  /**
   * Requête GET sécurisée
   */
  secureGet(url: string): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.get(url, { headers });
  }

  /**
   * Requête POST sécurisée
   */
  securePost(url: string, data: any): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.post(url, data, { headers });
  }
}