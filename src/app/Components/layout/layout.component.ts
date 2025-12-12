// src/app/Components/layout/layout.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet, Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  template: `
    <div class="d-flex min-vh-100">
      <!-- Contenu principal -->
      <main class="flex-grow-1 p-4" style="background-color: #f8f9fa;">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
    }
  `]
})
export class LayoutComponent implements OnInit {
  
  constructor(private router: Router) {}
  
  ngOnInit(): void {
    this.verifierAuthentification();
  }
  
  verifierAuthentification(): void {
    const utilisateur = localStorage.getItem('utilisateur_connecte');
    if (!utilisateur) {
      console.log('🔒 Non authentifié - redirection vers login');
      this.router.navigate(['/login']);
    }
  }
}