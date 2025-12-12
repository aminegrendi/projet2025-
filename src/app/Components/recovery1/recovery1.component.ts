import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recovery1',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './recovery1.component.html',
  styleUrls: ['./recovery1.component.css']
})
export class Recovery1Component {
  recoveryForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.recoveryForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  // Méthode appelée lors du changement d'email
  onEmailChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    console.log('Email modifié:', input.value);
  }

  // Méthode pour envoyer le lien de réinitialisation
  sendResetLink(): void {
    if (this.recoveryForm.invalid) {
      this.errorMessage = 'Veuillez saisir une adresse email valide.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const email = this.recoveryForm.get('email')?.value;
    
    // Simulation d'envoi
    setTimeout(() => {
      this.isLoading = false;
      this.successMessage = `Un lien de réinitialisation a été envoyé à ${email}`;
      
      setTimeout(() => {
        this.router.navigate(['/recovery2']);
      }, 2000);
    }, 1500);
  }

  // Méthode pour retourner à la page de login
  backToLogin(): void {
    this.router.navigate(['/login']);
  }

  // Méthode pour soumettre le formulaire
  onSubmit(): void {
    this.sendResetLink();
  }

  // Méthode pour revenir en arrière
  Back(): void {
    window.history.back();
  }
}