import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = 'aminegrendi39@gmail.com';
  password: string = '';
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private authService: AuthService) {}

  onSubmit() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    if (!this.isValidEmail(this.email)) {
      this.errorMessage = 'Veuillez entrer une adresse email valide';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    console.log('Tentative de connexion avec:', this.email);

    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        console.log('✅ Réponse du serveur:', response);
        this.loading = false;
        
        if (response.success) {
          this.successMessage = 'Connexion réussie !';
          
          if (response.token) {
            localStorage.setItem('token', response.token);
          }
          
          setTimeout(() => {
            alert(`Bienvenue ${response.user?.name || this.email} !`);
          }, 1000);
        } else {
          this.errorMessage = response.message || 'Échec de la connexion';
        }
      },
      error: (error) => {
        console.error('❌ Erreur de connexion:', error);
        this.loading = false;
        
        if (error.status === 0 || error.message?.includes('Unknown Error')) {
          this.errorMessage = 'Impossible de se connecter au serveur. Vérifiez que le serveur backend est démarré.';
        } else if (error.status === 404) {
          this.errorMessage = 'Serveur non trouvé. Vérifiez l\'URL.';
        } else if (error.status === 401) {
          this.errorMessage = 'Email ou mot de passe incorrect.';
        } else if (error.status === 400) {
          this.errorMessage = 'Données invalides. Vérifiez le format de vos informations.';
        } else {
          this.errorMessage = error.message || 'Erreur inconnue lors de la connexion';
        }
      }
    });
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  forgotPassword(event: Event) {
    event.preventDefault();
    alert(`Un lien de réinitialisation sera envoyé à: ${this.email || 'votre adresse email'}`);
  }

  goToSignup(event: Event) {
    event.preventDefault();
    alert('Redirection vers la page d\'inscription...');
  }
}