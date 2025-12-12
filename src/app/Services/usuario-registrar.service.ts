import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../../app/Components/models/user.model';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UsuarioRegistrarService {
  private urlBase = 'https://934vm7pw-5062.usw3.devtunnels.ms/api/User';

  constructor(private http: HttpClient) {}

  // Méthode pour enregistrer un utilisateur
  registerUser(usuario: any): Observable<any> { // Changé de User à any
    return this.http.post(`${this.urlBase}/Register`, usuario).pipe(
      catchError(err => {
        console.error('Erreur lors de l\'enregistrement de l\'utilisateur:', err);
        
        let message = 'Un problème est survenu lors de l\'enregistrement de l\'utilisateur.';
        
        if (err.status === 409) {
          message = 'L\'adresse email est déjà enregistrée.';
        } else if (err.status === 400) {
          message = 'Données invalides, veuillez vérifier les informations saisies.';
        } else if (err.status === 500) {
          message = 'Erreur du serveur, veuillez réessayer plus tard.';
        } else if (err.status === 0 || err.status === 504) {
          message = 'Le serveur est inaccessible. Veuillez vérifier votre connexion.';
        }
        
        return throwError(() => new Error(message));
      })
    );
  }

  // Méthode pour vérifier si un email est déjà enregistré
  verificarCorreo(correo: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.urlBase}/Correo/${encodeURIComponent(correo)}`).pipe(
      map(response => !!response),
      catchError(err => {
        console.warn('Impossible de vérifier l\'email:', err);
        
        if (err.status === 404) {
          return throwError(() => new Error('Email non trouvé'));
        }
        
        return throwError(() => new Error('Impossible de vérifier l\'adresse email.'));
      })
    );
  }

  // Méthode améliorée pour l'enregistrement avec validation
  registerUserWithValidation(usuario: any): Observable<any> { // Changé de User à any
    const errors = this.validateUser(usuario);
    if (errors.length > 0) {
      return throwError(() => new Error(errors.join('\n')));
    }

    return this.registerUser(usuario);
  }

  // Validation des données utilisateur
  private validateUser(usuario: any): string[] { // Changé de User à any
    const errors: string[] = [];

    if (!usuario.correo || !this.isValidEmail(usuario.correo)) {
      errors.push('Adresse email invalide.');
    }

    if (!usuario.password || usuario.password.length < 6) {
      errors.push('Le mot de passe doit contenir au moins 6 caractères.');
    }

    // Vérification conditionnelle - la propriété peut ne pas exister
    if (usuario.confirmarContrasena && usuario.password !== usuario.confirmarContrasena) {
      errors.push('Les mots de passe ne correspondent pas.');
    }

    if (!usuario.nombre || usuario.nombre.trim().length < 2) {
      errors.push('Le nom doit contenir au moins 2 caractères.');
    }

    if (!usuario.celular || !this.isValidPhone(usuario.celular)) {
      errors.push('Numéro de téléphone invalide.');
    }

    return errors;
  }

  // Validation d'email
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Validation de téléphone
  private isValidPhone(phone: string): boolean {
    const phoneRegex = /^[\d\s\-\+\(\)]{8,15}$/;
    return phoneRegex.test(phone);
  }

  // Méthode pour obtenir les messages d'erreur
  getErrorMessage(status: number): string {
    const errorMessages: { [key: number]: string } = {
      400: 'Données invalides. Veuillez vérifier les informations saisies.',
      401: 'Non autorisé. Veuillez vous connecter.',
      403: 'Accès refusé. Vous n\'avez pas les permissions nécessaires.',
      404: 'Ressource non trouvée.',
      409: 'Cet utilisateur existe déjà.',
      500: 'Erreur interne du serveur. Veuillez réessayer plus tard.',
      503: 'Service temporairement indisponible.',
      0: 'Impossible de se connecter au serveur. Vérifiez votre connexion internet.'
    };

    return errorMessages[status] || 'Une erreur inattendue est survenue.';
  }
}