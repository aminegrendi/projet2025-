import { Component } from '@angular/core';
import { AuthServiceService } from '../../Services/auth-service.service';
import { UsuarioRegistrarService } from '../../Services/usuario-registrar.service'; // Importar servicio
import { Router } from '@angular/router';
import { AdminUserService } from '../services/admin-user.service';

@Component({
  selector: 'app-reg-usuario',
  templateUrl: './reg-usuario.component.html',
  styleUrls: ['./reg-usuario.component.css']
})
export class RegUsuarioComponent {

  constructor(
    private auth: AuthServiceService,
    private usuarioRegistrarService: UsuarioRegistrarService, // Inyectar el servicio
    private router: Router,
    private adminUserService: AdminUserService
  ) {}

  ngOnInit(): void {
    if (!this.auth.getToken()) {
      window.location.href = '/login';
    }
  }

  Back(): void {
    window.history.back();
  }

  registerUser(): void {
    const usuario = {
      usuarioTipo: (document.getElementById('tipo-usuario') as HTMLSelectElement).value,
      nombre: (document.getElementById('nombre-usuario') as HTMLInputElement).value,
      celular: (document.getElementById('celular-usuario') as HTMLInputElement).value,
      correo: (document.getElementById('correo-usuario') as HTMLInputElement).value,
      password: (document.getElementById('contrasena-usuario') as HTMLInputElement).value,
      confirmarContrasena: (document.getElementById('confirmar-usuario') as HTMLInputElement).value
    };
  
    if (!usuario.usuarioTipo || !usuario.nombre || !usuario.celular || !usuario.correo || !usuario.password || !usuario.confirmarContrasena) {
      alert('Tous les champs sont obligatoires.');
      return;
    }
  
    if (usuario.password !== usuario.confirmarContrasena) {
      alert('Les mots de passe ne correspondent pas.');
      return;
    }
  
    this.usuarioRegistrarService.verificarCorreo(usuario.correo).subscribe({
      next: (correoExiste) => {
        if (correoExiste) {
          alert('L\'adresse email saisie est déjà enregistrée.');
        } else {
          this.enviarRegistro(usuario);
        }
      },
      error: (err) => {
        console.warn('Impossible de vérifier l\'email, mais nous allons tenter l\'inscription de toute façon.', err);
        this.enviarRegistro(usuario);
      }
    });
  }
  
  private enviarRegistro(usuario: any): void {
    this.usuarioRegistrarService.registerUser(usuario).subscribe({
      next: () => {
        alert('Utilisateur enregistré avec succès.');
        this.adminUserService.clearCache();
        this.router.navigate(['/menu-invernaderos']);
      },
      error: (err) => {
        console.error('Erreur lors de l\'enregistrement de l\'utilisateur:', err);
        alert('Erreur lors de l\'enregistrement de l\'utilisateur: ' + (err.error?.message || 'Veuillez réessayer plus tard.'));
      }
    });
  }
}