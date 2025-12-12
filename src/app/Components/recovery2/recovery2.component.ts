import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recovery2',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './recovery2.component.html',
  styleUrls: ['./recovery2.component.css']
})
export class Recovery2Component {
  passwordForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.passwordForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validator: this.passwordMatchValidator });
  }

  // Validateur personnalisé
  passwordMatchValidator(form: FormGroup): { [key: string]: boolean } | null {
    const password = form.get('newPassword')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    
    if (password !== confirmPassword) {
      form.get('confirmPassword')?.setErrors({ mismatch: true });
      return { mismatch: true };
    }
    return null;
  }

  // Méthode pour confirmer le nouveau mot de passe
  confirmPassword(): void {
    if (this.passwordForm.invalid) {
      if (this.passwordForm.hasError('mismatch')) {
        this.errorMessage = 'Les mots de passe ne correspondent pas.';
      } else {
        this.errorMessage = 'Veuillez remplir tous les champs correctement.';
      }
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const newPassword = this.passwordForm.get('newPassword')?.value;
    
    // Simulation
    setTimeout(() => {
      this.isLoading = false;
      this.successMessage = 'Votre mot de passe a été réinitialisé avec succès !';
      
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 2000);
    }, 1500);
  }

  // Méthode pour retourner à la page de login
  backToLogin(): void {
    this.router.navigate(['/login']);
  }

  // Méthode pour soumettre le formulaire
  onSubmit(): void {
    this.confirmPassword();
  }

  // Méthode pour revenir en arrière
  Back(): void {
    window.history.back();
  }
}