import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-ver-invernadero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ver-invernadero.component.html',
  styleUrls: ['./ver-invernadero.component.css']
})
export class VerInvernaderoComponent implements OnInit {
  
  invernaderoId: number = 0;
  invernadero: any = null;
  loading: boolean = false;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }
  
  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.invernaderoId = params['id'];
      if (this.invernaderoId) {
        this.loadInvernadero(this.invernaderoId);
      }
    });
  }
  
  loadInvernadero(id: number): void {
    this.loading = true;
    
    // Simulation de chargement
    setTimeout(() => {
      this.invernadero = {
        id: id,
        nombre: 'Serre Mediterraneenne ' + id,
        ubicacion: 'Zone Sud, Parcelle B' + id,
        tamano: '150.5',
        tipo: 'verre',
        estado: 'activo',
        descripcion: 'Serre principale pour cultures maraicheres.',
        fechaCreacion: '2024-01-15',
        sensores: [
          { nombre: 'Temperature', valor: '24°C', estado: 'actif' },
          { nombre: 'Humidite', valor: '65%', estado: 'actif' },
          { nombre: 'Luminosite', valor: '850 lux', estado: 'actif' }
        ]
      };
      this.loading = false;
    }, 1000);
  }
  
  goBack(): void {
    this.router.navigate(['/menu-invernaderos']);
  }
  
  editInvernadero(): void {
    this.router.navigate(['/editar-invernadero', this.invernaderoId]);
  }
}