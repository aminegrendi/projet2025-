import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { User } from '../../Components/models/user.model'; // CORRECTION ICI
import { updateUserDTO } from '../models/DTOs/updateUserDTO';

@Injectable({
  providedIn: 'root'
})
export class AdminUserService {
  private url = 'https://934vm7pw-5062.usw3.devtunnels.ms/api/User/';
  private findall = 'FindAll';
  private update = 'UpdateUser';

  private userCache: User[] | null = null;
  private readonly localStorageKey = 'users_cache';
  private readonly cacheTimeKey = 'users_cache_time';
  private readonly cacheDurationMs = 5 * 60 * 1000; // 5 minutes

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    // 1. Utiliser le cache en mémoire si disponible
    if (this.userCache) {
      console.log('📦 Utilisation du cache mémoire');
      return new Observable<User[]>(observer => {
        observer.next(this.userCache!);
        observer.complete();
      });
    }

    // 2. Vérifier le localStorage
    const cacheJson = localStorage.getItem(this.localStorageKey);
    const cacheTime = localStorage.getItem(this.cacheTimeKey);
    
    if (cacheJson && cacheTime) {
      const cacheAge = Date.now() - parseInt(cacheTime, 10);
      
      if (cacheAge < this.cacheDurationMs) {
        console.log('💾 Utilisation du cache localStorage');
        this.userCache = JSON.parse(cacheJson);
        return new Observable<User[]>(observer => {
          observer.next(this.userCache!);
          observer.complete();
        });
      } else {
        console.log('⏰ Cache expiré, nettoyage...');
        this.clearCache();
      }
    }

    // 3. Requête au backend
    console.log('🌐 Appel API pour récupérer les utilisateurs');
    return new Observable<User[]>(observer => {
      this.http.get<User[]>(this.url + this.findall).subscribe({
        next: (data) => {
          console.log('✅ Données reçues, mise en cache');
          this.userCache = data;
          localStorage.setItem(this.localStorageKey, JSON.stringify(data));
          localStorage.setItem(this.cacheTimeKey, Date.now().toString());
          observer.next(data);
          observer.complete();
        },
        error: (err) => {
          console.error('❌ Erreur lors de la récupération des utilisateurs:', err);
          observer.error(err);
        }
      });
    });
  }

  deleteUser(email: string): Observable<any> {
    console.log(`🗑️ Suppression de l'utilisateur: ${email}`);
    return this.http.delete(this.url + email).pipe(
      catchError(error => {
        console.error(`❌ Erreur lors de la suppression de ${email}:`, error);
        return throwError(() => error);
      })
    );
  }

  updateUser(upUser: updateUserDTO): Observable<User> {
    console.log('✏️ Mise à jour utilisateur:', upUser);
    
    // Nettoyer le cache pour maintenir la synchronisation
    this.clearCache();

    return this.http.patch<User>(this.url + this.update, upUser).pipe(
      catchError(error => {
        console.error('❌ Erreur lors de la mise à jour:', error);
        return throwError(() => error);
      })
    );
  }

  clearCache(): void {
    console.log('🧹 Nettoyage du cache');
    this.userCache = null;
    localStorage.removeItem(this.localStorageKey);
    localStorage.removeItem(this.cacheTimeKey);
  }

  // Méthodes supplémentaires utiles

  getUserByEmail(email: string): Observable<User | null> {
    return new Observable<User | null>(observer => {
      this.getUsers().subscribe({
        next: (users) => {
          const user = users.find(u => u.correo === email);
          observer.next(user || null);
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }

  refreshUsers(): Observable<User[]> {
    console.log('🔄 Rafraîchissement forcé des utilisateurs');
    this.clearCache();
    return this.getUsers();
  }

  getCacheInfo(): { hasCache: boolean, cacheSize: number, cacheTime: string | null } {
    const cacheJson = localStorage.getItem(this.localStorageKey);
    const cacheTime = localStorage.getItem(this.cacheTimeKey);
    
    return {
      hasCache: !!(cacheJson && cacheTime),
      cacheSize: cacheJson ? cacheJson.length : 0,
      cacheTime: cacheTime ? new Date(parseInt(cacheTime, 10)).toLocaleString() : null
    };
  }
}