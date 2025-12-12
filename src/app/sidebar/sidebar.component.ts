import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  utilisateurConnecte: any = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.chargerUtilisateur();
  }

  chargerUtilisateur(): void {
    const utilisateur = localStorage.getItem('utilisateur_connecte');
    if (utilisateur) {
      this.utilisateurConnecte = JSON.parse(utilisateur);
      console.log('👤 Utilisateur sidebar:', this.utilisateurConnecte);
    }
  }

  // ============================
  // NAVIGATION PRINCIPALE
  // ============================

  // 1. Tableau de bord / Menu des serres
  goToDashboard(): void {
    console.log('🏠 Navigation vers tableau de bord');
    this.router.navigate(['/menu-invernaderos']);
  }

  // 2. Ajouter une serre
  goToAddSerre(): void {
    console.log('➕ Navigation vers ajouter une serre');
    this.router.navigate(['/registrar-invernadero']);
  }

  // 3. Statistiques
  goToStatistics(): void {
    console.log('📊 Navigation vers statistiques');
    this.router.navigate(['/estadisticas']);
  }

  // 4. Gestion des utilisateurs
  goToUserManagement(): void {
    console.log('👥 Navigation vers gestion utilisateurs');
    // Vérifier si l'utilisateur est admin
    if (this.utilisateurConnecte?.role === 'admin') {
      this.router.navigate(['/gestion-utilisateurs']);
    } else {
      alert('Accès réservé aux administrateurs');
      // Ou rediriger vers une page d'autorisation
      // this.router.navigate(['/non-autorise']);
    }
  }

  // 5. Mon profil
  goToProfile(): void {
    console.log('👤 Navigation vers profil');
    if (this.utilisateurConnecte?.id) {
      this.router.navigate(['/profil', this.utilisateurConnecte.id]);
    } else {
      this.router.navigate(['/profil']);
    }
  }

  // 6. Paramètres
  goToSettings(): void {
    console.log('⚙️ Navigation vers paramètres');
    this.router.navigate(['/parametres']);
  }

  // 7. Aide / Support
  goToHelp(): void {
    console.log('❓ Navigation vers aide');
    this.router.navigate(['/aide']);
  }

  // 8. À propos
  goToAbout(): void {
    console.log('ℹ️ Navigation vers à propos');
    this.router.navigate(['/a-propos']);
  }

  // 9. Documentation
  goToDocumentation(): void {
    console.log('📚 Navigation vers documentation');
    window.open('https://docs.smartgreen.com', '_blank');
  }

  // 10. Notifications
  goToNotifications(): void {
    console.log('🔔 Navigation vers notifications');
    this.router.navigate(['/notifications']);
  }

  // 11. Historique
  goToHistory(): void {
    console.log('📜 Navigation vers historique');
    this.router.navigate(['/historique']);
  }

  // 12. Rapports
  goToReports(): void {
    console.log('📈 Navigation vers rapports');
    this.router.navigate(['/rapports']);
  }

  // ============================
  // FONCTIONS UTILITAIRES
  // ============================

  // Déconnexion
  logout(): void {
    console.log('🔓 Déconnexion');
    
    // Confirmation
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      // Nettoyer le localStorage
      localStorage.removeItem('utilisateur_connecte');
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_session');
      
      // Redirection vers login
      this.router.navigate(['/login']).then(() => {
        // Forcer le rechargement pour nettoyer l'état
        window.location.reload();
      });
    }
  }

  // Retour à l'accueil
  goToHome(): void {
    console.log('🏡 Navigation vers accueil');
    this.router.navigate(['/']);
  }

  // Rafraîchir la page actuelle
  refreshCurrentPage(): void {
    console.log('🔄 Rafraîchissement');
    window.location.reload();
  }

  // Ouvrir le chat support
  openSupportChat(): void {
    console.log('💬 Ouvrir chat support');
    // Implémentez votre logique de chat ici
    alert('Chat support - Fonctionnalité à implémenter');
  }

  // Basculer le mode sombre/clair
  toggleDarkMode(): void {
    console.log('🌙 Basculer mode sombre');
    const body = document.body;
    body.classList.toggle('dark-mode');
    
    // Sauvegarder la préférence
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode.toString());
    
    // Message
    const mode = isDarkMode ? 'sombre' : 'clair';
    alert(`Mode ${mode} activé`);
  }

  // Voir toutes les serres
  goToAllGreenhouses(): void {
    console.log('🌿 Navigation vers toutes les serres');
    this.router.navigate(['/toutes-les-serres']);
  }

  // Voir mes serres
  goToMyGreenhouses(): void {
    console.log('🏠 Navigation vers mes serres');
    if (this.utilisateurConnecte?.id) {
      this.router.navigate(['/mes-serres', this.utilisateurConnecte.id]);
    } else {
      this.router.navigate(['/mes-serres']);
    }
  }
}