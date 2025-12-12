import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-editar-invernadero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editar-invernadero.component.html',
  styleUrls: ['./editar-invernadero.component.css']
})
export class EditarInvernaderoComponent implements OnInit {
  
  // Donnees de la serre (note: j'ai change 'tamaño' en 'tamano' pour eviter les problemes de caracteres)
  invernadero: any = {
    id: 0,
    nombre: '',
    ubicacion: '',
    tamano: '',  // Changé de 'tamaño' à 'tamano'
    tipo: 'tunnel',
    estado: 'activo',
    descripcion: '',
    fechaCreacion: '',
    fechaActualizacion: '',
    sensores: []  // IDs des capteurs selectionnes
  };
  
  // Liste des capteurs disponibles
  sensors = [
    { id: 1, name: 'Temperature', icon: 'bi bi-thermometer-half' },
    { id: 2, name: 'Humidite', icon: 'bi bi-moisture' },
    { id: 3, name: 'Luminosite', icon: 'bi bi-brightness-high' },
    { id: 4, name: 'CO₂', icon: 'bi bi-cloud' },
    { id: 5, name: 'pH Sol', icon: 'bi bi-droplet-half' },
    { id: 6, name: 'Niveau eau', icon: 'bi bi-water' },
    { id: 7, name: 'Vent', icon: 'bi bi-wind' },
    { id: 8, name: 'Pluie', icon: 'bi bi-cloud-rain' }
  ];
  
  // Etats du composant
  isEditMode: boolean = false;
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  
  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }
  
  ngOnInit(): void {
    // Recuperer l'ID depuis les parametres de route
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.isEditMode = true;
        this.loadInvernadero(id);
      } else {
        this.isEditMode = false;
        this.initializeNewInvernadero();
      }
    });
  }
  
  initializeNewInvernadero(): void {
    this.invernadero = {
      id: 0,
      nombre: '',
      ubicacion: '',
      tamano: '',  // Changé de 'tamaño' à 'tamano'
      tipo: 'tunnel',
      estado: 'activo',
      descripcion: '',
      fechaCreacion: new Date().toISOString(),
      fechaActualizacion: '',
      sensores: [1, 3]  // Capteurs par defaut
    };
  }
  
  loadInvernadero(id: number | string): void {
    this.loading = true;
    this.errorMessage = '';
    
    console.log('🔄 Chargement de la serre ID:', id);
    
    // Simulation de chargement avec timeout
    setTimeout(() => {
      try {
        // Simulation de donnees (remplacer par appel API)
        this.invernadero = {
          id: id,
          nombre: 'Serre Mediterraneenne',
          ubicacion: 'Zone Sud, Parcelle B3',
          tamano: '150.5',  // Changé de 'tamaño' à 'tamano'
          tipo: 'verre',
          estado: 'activo',
          descripcion: 'Serre principale pour cultures maraicheres. Equipee de systeme d\'irrigation automatique.',
          fechaCreacion: '2024-01-15T10:30:00',
          fechaActualizacion: new Date().toISOString(),
          sensores: [1, 2, 3, 5]  // Capteurs selectionnes
        };
        
        console.log('✅ Serre chargee:', this.invernadero);
        this.successMessage = 'Serre chargee avec succes';
        
        // Effacer le message de succes apres 3 secondes
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      } catch (error) {
        this.errorMessage = 'Erreur lors du chargement de la serre';
        console.error('❌ Erreur:', error);
      } finally {
        this.loading = false;
      }
    }, 1000);
  }
  
  saveChanges(): void {
    // Validation
    if (!this.invernadero.nombre || !this.invernadero.ubicacion || !this.invernadero.tamano) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
      return;
    }
    
    this.loading = true;
    this.errorMessage = '';
    
    console.log('💾 Enregistrement des modifications:', this.invernadero);
    
    // Simulation d'enregistrement
    setTimeout(() => {
      try {
        // Ajouter la date de mise a jour
        this.invernadero.fechaActualizacion = new Date().toISOString();
        
        if (this.isEditMode) {
          console.log('✅ Serre mise a jour:', this.invernadero);
          this.successMessage = `Serre "${this.invernadero.nombre}" mise a jour avec succes!`;
        } else {
          // Generer un ID pour la nouvelle serre
          this.invernadero.id = Math.floor(Math.random() * 1000) + 100;
          this.invernadero.fechaCreacion = new Date().toISOString();
          console.log('✅ Nouvelle serre creee:', this.invernadero);
          this.successMessage = `Serre "${this.invernadero.nombre}" creee avec succes!`;
        }
        
        // Redirection apres succes
        setTimeout(() => {
          this.goBack();
        }, 2000);
        
      } catch (error) {
        this.errorMessage = 'Erreur lors de l\'enregistrement';
        console.error('❌ Erreur:', error);
      } finally {
        this.loading = false;
      }
    }, 1500);
  }
  
  deleteInvernadero(): void {
    if (!confirm(`Etes-vous sûr de vouloir supprimer la serre "${this.invernadero.nombre}" ?`)) {
      return;
    }
    
    this.loading = true;
    console.log('🗑️ Suppression de la serre:', this.invernadero.id);
    
    // Simulation de suppression
    setTimeout(() => {
      console.log('✅ Serre supprimee');
      this.successMessage = 'Serre supprimee avec succes';
      
      setTimeout(() => {
        this.goBack();
      }, 1500);
    }, 1000);
  }
  
  goBack(): void {
    this.router.navigate(['/menu-invernaderos']);
  }
  
  resetForm(): void {
    if (this.isEditMode) {
      if (confirm('Voulez-vous reinitialiser le formulaire ? Les modifications non sauvegardees seront perdues.')) {
        this.loadInvernadero(this.invernadero.id);
      }
    } else {
      this.initializeNewInvernadero();
    }
  }
  
  // Methodes pour la gestion des capteurs
  isSensorSelected(sensorId: number): boolean {
    return this.invernadero.sensores?.includes(sensorId) || false;
  }
  
  toggleSensor(sensorId: number): void {
    if (!this.invernadero.sensores) {
      this.invernadero.sensores = [];
    }
    
    const index = this.invernadero.sensores.indexOf(sensorId);
    if (index === -1) {
      // Ajouter le capteur
      this.invernadero.sensores.push(sensorId);
    } else {
      // Retirer le capteur
      this.invernadero.sensores.splice(index, 1);
    }
    
    console.log('Capteurs selectionnes:', this.invernadero.sensores);
  }
}