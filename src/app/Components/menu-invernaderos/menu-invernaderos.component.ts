import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-menu-invernaderos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-invernaderos.component.html',
  styleUrls: ['./menu-invernaderos.component.css']
})
export class MenuInvernaderosComponent implements OnInit {
  invernaderos: any[] = [];
  isLoading: boolean = false;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadInvernaderos();
  }

  loadInvernaderos() {
    this.isLoading = true;
    this.apiService.getInvernaderos()
      .subscribe({
        next: (data) => {
          this.invernaderos = data;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Erreur:', error);
          this.isLoading = false;
        }
      });
  }

  logout() {
    this.apiService.logout();
    this.router.navigate(['/login']);
  }

  goToAdmin() {
    this.router.navigate(['/admin-cuentas']);
  }

  createInvernadero() {
    this.router.navigate(['/invernaderos/registrar']);
  }

  editInvernadero(id: string) {
    this.router.navigate([`/editar-invernadero/${id}`]);
  }
}