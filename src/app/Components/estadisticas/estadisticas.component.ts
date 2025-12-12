import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estadisticas.component.html',
  styleUrls: ['./estadisticas.component.css']
})
export class EstadisticasComponent implements OnInit {
  // Propriétés pour la recherche
  termeRecherche: string = '';
  statistiquesFiltrees: any[] = [];
  toutesStatistiques: any[] = [];
  suggestionsFiltrees: string[] = [];
  indexSuggestionSelectionnee: number = -1;
  afficherSuggestions: boolean = false;
  messageChargement: string = '';
  erreur: string = '';

  constructor(private router: Router) {
    console.log('📊 EstadisticasComponent chargé');
  }

  ngOnInit(): void {
    this.chargerStatistiques();
  }

  chargerStatistiques(): void {
    this.messageChargement = 'Chargement des statistiques...';
    
    // Simulation de chargement
    setTimeout(() => {
      this.toutesStatistiques = [
        { 
          id: 'SERRE-001', 
          nom: 'Serre Principale', 
          temperatureMoyenne: 24,
          humiditeMoyenne: 65,
          consommationEau: 150,
          production: 1200,
          date: '01-08-2025'
        },
        { 
          id: 'SERRE-002', 
          nom: 'Serre Test', 
          temperatureMoyenne: 22,
          humiditeMoyenne: 70,
          consommationEau: 120,
          production: 800,
          date: '15-08-2025'
        },
        { 
          id: 'SERRE-003', 
          nom: 'Serre Admin', 
          temperatureMoyenne: 26,
          humiditeMoyenne: 60,
          consommationEau: 180,
          production: 1500,
          date: '10-08-2025'
        },
        { 
          id: 'SERRE-004', 
          nom: 'Ma Première Serre', 
          temperatureMoyenne: 23,
          humiditeMoyenne: 68,
          consommationEau: 100,
          production: 600,
          date: '25-07-2025'
        }
      ];
      
      this.statistiquesFiltrees = [...this.toutesStatistiques];
      this.messageChargement = '';
      console.log('📈 Statistiques chargées:', this.toutesStatistiques.length);
    }, 1000);
  }

  // ============================
  // MÉTHODES DE NAVIGATION
  // ============================

  retourMenu(): void {
    console.log('🔙 Retour au menu');
    this.router.navigate(['/menu-invernaderos']);
  }

  // ============================
  // MÉTHODES DE RECHERCHE
  // ============================

  surChangementEntree(): void {
    const term = this.termeRecherche.toLowerCase().trim();
    
    // Filtrer les suggestions
    this.suggestionsFiltrees = this.toutesStatistiques
      .map(item => `${item.id} - ${item.nom}`)
      .filter(suggestion => suggestion.toLowerCase().includes(term))
      .slice(0, 5);
    
    // Filtrer les statistiques
    if (term === '') {
      this.statistiquesFiltrees = [...this.toutesStatistiques];
    } else {
      this.statistiquesFiltrees = this.toutesStatistiques.filter(item =>
        item.id.toLowerCase().includes(term) ||
        item.nom.toLowerCase().includes(term)
      );
    }
    
    this.afficherSuggestions = this.suggestionsFiltrees.length > 0;
  }

  surTouchePressee(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (this.indexSuggestionSelectionnee < this.suggestionsFiltrees.length - 1) {
        this.indexSuggestionSelectionnee++;
      } else {
        this.indexSuggestionSelectionnee = 0;
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (this.indexSuggestionSelectionnee > 0) {
        this.indexSuggestionSelectionnee--;
      } else {
        this.indexSuggestionSelectionnee = this.suggestionsFiltrees.length - 1;
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (this.indexSuggestionSelectionnee >= 0 && 
          this.indexSuggestionSelectionnee < this.suggestionsFiltrees.length) {
        this.selectionnerSuggestion(this.suggestionsFiltrees[this.indexSuggestionSelectionnee]);
      } else {
        this.filtrerStatistiques();
      }
    } else if (event.key === 'Escape') {
      this.afficherSuggestions = false;
      this.indexSuggestionSelectionnee = -1;
    }
  }

  surFocus(): void {
    if (this.termeRecherche.trim() !== '') {
      this.afficherSuggestions = true;
    }
  }

  surPerteFocus(): void {
    setTimeout(() => {
      this.afficherSuggestions = false;
      this.indexSuggestionSelectionnee = -1;
    }, 200);
  }

  filtrerStatistiques(): void {
    const term = this.termeRecherche.toLowerCase().trim();
    
    if (term === '') {
      this.statistiquesFiltrees = [...this.toutesStatistiques];
    } else {
      this.statistiquesFiltrees = this.toutesStatistiques.filter(item =>
        item.id.toLowerCase().includes(term) ||
        item.nom.toLowerCase().includes(term)
      );
    }
    
    this.afficherSuggestions = false;
  }

  reinitialiserRecherche(): void {
    this.termeRecherche = '';
    this.statistiquesFiltrees = [...this.toutesStatistiques];
    this.afficherSuggestions = false;
    this.indexSuggestionSelectionnee = -1;
  }

  selectionnerSuggestion(suggestion: string): void {
    // Extraire l'ID de la suggestion
    const idMatch = suggestion.match(/^([A-Z]+-\d+)/);
    if (idMatch) {
      this.termeRecherche = idMatch[1];
    } else {
      this.termeRecherche = suggestion;
    }
    
    this.afficherSuggestions = false;
    this.indexSuggestionSelectionnee = -1;
    this.filtrerStatistiques();
  }

  // ============================
  // MÉTHODES UTILITAIRES
  // ============================

  rafraichir(): void {
    console.log('🔄 Rafraîchissement des statistiques');
    this.messageChargement = 'Actualisation...';
    this.erreur = '';
    
    setTimeout(() => {
      this.chargerStatistiques();
      this.messageChargement = 'Statistiques actualisées à ' + new Date().toLocaleTimeString();
      
      setTimeout(() => {
        this.messageChargement = '';
      }, 2000);
    }, 500);
  }

  exporterStatistiques(): void {
    console.log('📤 Exportation des statistiques');
    alert('Exportation des statistiques en CSV');
    // Implémentez l'exportation ici
  }

  genererRapport(): void {
    console.log('📄 Génération de rapport');
    alert('Génération de rapport PDF');
    // Implémentez la génération de rapport ici
  }
}