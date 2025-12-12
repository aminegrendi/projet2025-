import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-editar-invernadero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editar-invernadero.component.html',
  styleUrls: ['./editar-invernadero.component.css']
})
export class EditarInvernaderoComponent implements OnInit {

  id: string = '';
  nombre: string = '';
  ubicacion: string = '';
  tamano: string = '';
  cultivo: string = '';
  isLoading: boolean = false;
  msgUser: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.loadInvernadero();
  }

  loadInvernadero() {
    if (!this.id) return;
    
    this.isLoading = true;
    this.apiService.getInvernaderoById(this.id)
      .subscribe({
        next: (data: any) => {
          this.nombre = data?.nombre || '';
          this.ubicacion = data?.ubicacion || '';
          this.tamano = data?.tamano || '';
          this.cultivo = data?.cultivo || '';
          this.isLoading = false;
        },
        error: (error: any) => {
          console.error('Erreur:', error);
          this.msgUser = error.message || 'Erreur lors du chargement';
          this.isLoading = false;
        }
      });
  }

  update() {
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

    this.apiService.updateInvernadero(this.id, invernaderoData)
      .subscribe({
        next: (response: any) => {
          console.log('Invernadero mis à jour:', response);
          this.msgUser = 'Invernadero mis à jour avec succès !';
          
          setTimeout(() => {
            this.router.navigate(['/menu-invernaderos']);
          }, 2000);
        },
        error: (error: any) => {
          console.error('Erreur:', error);
          this.msgUser = error.message || 'Erreur de mise à jour';
          this.isLoading = false;
        }
      });
  }

  cancel() {
    this.router.navigate(['/menu-invernaderos']);
  }
}
