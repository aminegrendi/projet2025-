import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-registrar-invernadero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registrar-invernadero.component.html',
  styleUrls: ['./registrar-invernadero.component.css']
})
export class RegistrarInvernaderoComponent {
  nombre: string = '';
  ubicacion: string = '';
  tamano: string = '';
  cultivo: string = '';
  isLoading: boolean = false;
  msgUser: string = '';

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  save() {
    if (!this.nombre || !this.ubicacion) {
      this.msgUser = 'Veuillez remplir les champs obligatoires';
      return;
    }

    this.isLoading = true;
    
    const invernaderoData = {
      nombre: this.nombre,
      ubicacion: this.ubicacion,
      tamano: this.tamano,
      cultivo: this.cultivo
    };

    this.apiService.createInvernadero(invernaderoData)
      .subscribe({
        next: (response) => {
          console.log('Invernadero créé:', response);
          this.msgUser = 'Invernadero créé avec succès!';
          setTimeout(() => {
            this.router.navigate(['/menu-invernaderos']);
          }, 2000);
        },
        error: (error) => {
          console.error('Erreur:', error);
          this.msgUser = error.message || 'Erreur de création';
          this.isLoading = false;
        }
      });
  }

  cancel() {
    this.router.navigate(['/menu-invernaderos']);
  }
}