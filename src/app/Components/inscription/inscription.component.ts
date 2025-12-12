import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.css']
})
export class InscriptionComponent {
  inscriptionForm: FormGroup;
  message: string = '';
  isLoading: boolean = false;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.inscriptionForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(6)]],
      confirmerMotDePasse: ['', [Validators.required]],
      telephone: ['']
    }, { validators: this.passwordsMatch });
    
    console.log('✅ InscriptionComponent chargé');
  }

  passwordsMatch(group: FormGroup) {
    const password = group.get('motDePasse')?.value;
    const confirmPassword = group.get('confirmerMotDePasse')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  get f() { return this.inscriptionForm.controls; }

  togglePasswordVisibility(field: 'password' | 'confirm'): void {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  async soumettreInscription(): Promise<void> {
    console.clear();
    console.log('🎭 MODE SIMULATION ACTIVÉ');
    
    // Validation du formulaire
    Object.keys(this.inscriptionForm.controls).forEach(key => {
      const control = this.inscriptionForm.get(key);
      control?.markAsTouched();
    });

    if (this.inscriptionForm.invalid) {
      this.message = '❌ Veuillez corriger les erreurs dans le formulaire.';
      
      // Afficher les erreurs détaillées
      Object.keys(this.inscriptionForm.controls).forEach(key => {
        const control = this.inscriptionForm.get(key);
        if (control?.invalid) {
          console.log(`❌ Erreur ${key}:`, control.errors);
        }
      });
      
      return;
    }

    this.isLoading = true;
    this.message = '⏳ Inscription en cours (simulation)...';

    const donneesUtilisateur = {
      nom: this.inscriptionForm.value.nom.trim(),
      prenom: this.inscriptionForm.value.prenom.trim(),
      email: this.inscriptionForm.value.email.trim().toLowerCase(),
      telephone: this.inscriptionForm.value.telephone?.trim() || null,
      dateInscription: new Date().toISOString()
    };

    console.log('📝 Données utilisateur:', donneesUtilisateur);

    // Simulation d'un appel API avec délai
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simuler une réponse
    this.isLoading = false;
    
    // 90% de succès, 10% d'échec (email déjà utilisé)
    const succes = Math.random() > 0.1;
    
    if (succes) {
      this.message = '✅ Inscription réussie ! Redirection vers la connexion...';
      console.log('🎉 Simulation réussie');
      
      // Sauvegarder dans localStorage pour simulation
      this.sauvegarderUtilisateurSimule(donneesUtilisateur);
      
      // Redirection après 2 secondes
      setTimeout(() => {
        console.log('🔗 Navigation vers login');
        this.router.navigate(['/login']);
      }, 2000);
    } else {
      this.message = '❌ Cet email est déjà utilisé. Essayez un autre email.';
      console.log('⚠️ Simulation: Email déjà utilisé');
    }
  }

  private sauvegarderUtilisateurSimule(utilisateur: any): void {
    try {
      // Récupérer la liste actuelle des utilisateurs
      const utilisateurs = JSON.parse(localStorage.getItem('smartgreen_utilisateurs') || '[]');
      
      // Ajouter le nouvel utilisateur
      utilisateurs.push({
        ...utilisateur,
        id: Date.now(),
        role: 'utilisateur',
        actif: true
      });
      
      // Sauvegarder
      localStorage.setItem('smartgreen_utilisateurs', JSON.stringify(utilisateurs));
      localStorage.setItem('dernier_utilisateur', JSON.stringify(utilisateur));
      
      console.log('💾 Utilisateur sauvegardé dans localStorage:', utilisateur);
      console.log('📊 Total utilisateurs:', utilisateurs.length);
      
    } catch (error) {
      console.error('❌ Erreur sauvegarde localStorage:', error);
    }
  }

  getErrorMessage(controlName: string): string {
    const control = this.inscriptionForm.get(controlName);
    
    if (!control || !control.errors || !control.touched) return '';
    
    const errors = control.errors;
    
    if (errors['required']) return 'Ce champ est obligatoire';
    if (errors['minlength']) return `Minimum ${errors['minlength'].requiredLength} caractères`;
    if (errors['email']) return 'Email invalide';
    if (errors['mismatch']) return 'Les mots de passe ne correspondent pas';
    
    return 'Valeur invalide';
  }

  retourConnexion(): void {
    console.log('🔗 Retour vers connexion');
    this.router.navigate(['/login']);
  }

  reinitialiserFormulaire(): void {
    this.inscriptionForm.reset();
    this.message = '';
    this.showPassword = false;
    this.showConfirmPassword = false;
    
    Object.keys(this.inscriptionForm.controls).forEach(key => {
      this.inscriptionForm.get(key)?.markAsUntouched();
    });
    
    console.log('🔄 Formulaire réinitialisé');
  }

  // MÉTHODE AJOUTÉE POUR CORRIGER L'ERREUR
  afficherUtilisateursSimules(): void {
    console.clear();
    console.log('🔍 ===== DEBUG MODE =====');
    
    try {
      // Récupérer les utilisateurs
      const utilisateurs = JSON.parse(localStorage.getItem('smartgreen_utilisateurs') || '[]');
      
      // Récupérer le dernier utilisateur inscrit
      const dernierUtilisateur = JSON.parse(localStorage.getItem('dernier_utilisateur') || 'null');
      
      console.log('📦 Données localStorage:');
      console.log('- smartgreen_utilisateurs:', utilisateurs);
      console.log('- dernier_utilisateur:', dernierUtilisateur);
      console.log(`📊 Total utilisateurs: ${utilisateurs.length}`);
      
      if (utilisateurs.length > 0) {
        console.table(utilisateurs);
      }
      
      // Afficher un message dans l'interface
      if (utilisateurs.length === 0) {
        this.message = '📭 Aucun utilisateur simulé trouvé. Inscrivez-vous d\'abord !';
      } else {
        const count = utilisateurs.length;
        const derniers = utilisateurs.slice(-3).reverse();
        const liste = derniers.map((u: any, i: number) => 
          `${i+1}. ${u.prenom} ${u.nom} (${u.email})`
        ).join(', ');
        
        this.message = `📊 ${count} utilisateur(s) simulé(s). Derniers: ${liste}`;
      }
      
    } catch (error) {
      console.error('❌ Erreur:', error);
      this.message = '❌ Erreur lors de la lecture des données de simulation';
    }
    
    console.log('🔍 ===== FIN DEBUG =====');
  }
}