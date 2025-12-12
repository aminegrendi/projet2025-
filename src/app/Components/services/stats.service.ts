// src/app/Components/services/stats.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { StatsInvernaderos, DailyStat } from '../models/StatsInvernaderos.model';

@Injectable({
  providedIn: 'root'
})
export class StatsService {
  private apiUrl = 'http://localhost:3000/api/stats';

  constructor(private http: HttpClient) {}

  getAllStats(): Observable<StatsInvernaderos[]> {
    return this.http.get<StatsInvernaderos[]>(this.apiUrl).pipe(
      catchError((error) => {
        console.error('Erreur API, simulation des données:', error);
        return this.getStatsSimulees();
      })
    );
  }

  private getStatsSimulees(): Observable<StatsInvernaderos[]> {
    const maintenant = new Date().toISOString();
    
    const statsSimulees: StatsInvernaderos[] = [
      {
        idInvernadero: 'SERRE-001',
        nom: 'Serre Principale',
        stats: [
          { type: 'temperature', valeur: 24.5, unite: '°C', date: maintenant, etat: 'normal' },
          { type: 'humidite', valeur: 68, unite: '%', date: maintenant, etat: 'normal' },
          { type: 'lumiere', valeur: 1250, unite: 'lux', date: maintenant, etat: 'normal' },
          { type: 'co2', valeur: 455, unite: 'ppm', date: maintenant, etat: 'normal' }
        ],
        dateMaj: maintenant,
        etatGlobal: 'excellent'
      },
      {
        idInvernadero: 'SERRE-002',
        nom: 'Serre Secondaire',
        stats: [
          { type: 'temperature', valeur: 22.8, unite: '°C', date: maintenant, etat: 'normal' },
          { type: 'humidite', valeur: 72, unite: '%', date: maintenant, etat: 'normal' },
          { type: 'lumiere', valeur: 1180, unite: 'lux', date: maintenant, etat: 'normal' },
          { type: 'co2', valeur: 425, unite: 'ppm', date: maintenant, etat: 'normal' }
        ],
        dateMaj: maintenant,
        etatGlobal: 'bon'
      }
    ];
    
    return of(statsSimulees);
  }
}