import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-admin-cuentas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-cuentas.component.html',
  styleUrls: ['./admin-cuentas.component.css']
})
export class AdminCuentasComponent implements OnInit {
  users: any[] = [];
  isLoading: boolean = false;
  msgUser: string = '';

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;

    // ✅ Ajout des types explicites
    this.apiService.getUsers()
      .subscribe({
        next: (data: any[]) => {
          this.users = data;
          this.isLoading = false;
        },
        error: (error: any) => {
          console.error('Erreur:', error);
          this.msgUser = error.message || 'Erreur lors du chargement des utilisateurs';
          this.isLoading = false;
        }
      });
  }

  logout() {
    this.apiService.logout();
    this.router.navigate(['/login']);
  }

  goToInvernaderos() {
    this.router.navigate(['/menu-invernaderos']);
  }
}
