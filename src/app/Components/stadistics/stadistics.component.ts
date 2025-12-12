// src/app/Components/stadistics/stadistics.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DailyStat } from '../models/StatsInvernaderos.model';

@Component({
  selector: 'app-stadistics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card mb-3">
      <div class="card-header bg-info text-white">
        <h5 class="card-title mb-0">
          <i class="bi bi-graph-up me-2"></i>
          Statistiques pour {{ idInvernadero }}
        </h5>
      </div>
      <div class="card-body">
        <div *ngIf="!stats || stats.length === 0" class="text-center text-muted">
          <i class="bi bi-exclamation-circle me-2"></i>
          Aucune donnée disponible
        </div>
        
        <div *ngIf="stats && stats.length > 0" class="row">
          <div *ngFor="let stat of stats" class="col-6 col-md-3 mb-3">
            <div class="card stat-card h-100" [ngClass]="getStatCardClass(stat)">
              <div class="card-body text-center">
                <h6 class="card-subtitle mb-2 text-muted">
                  <i [class]="getStatIcon(stat.type)" class="me-2"></i>
                  {{ getStatLabel(stat.type) }}
                </h6>
                <h4 class="card-title fw-bold">{{ stat.valeur }} {{ stat.unite }}</h4>
                <small class="text-muted">{{ stat.date | date:'HH:mm' }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .stat-card {
      border-radius: 10px;
      transition: transform 0.2s;
    }
    
    .stat-card:hover {
      transform: translateY(-3px);
    }
    
    .stat-card.temperature { border-left: 4px solid #dc3545; }
    .stat-card.humidite { border-left: 4px solid #0d6efd; }
    .stat-card.lumiere { border-left: 4px solid #ffc107; }
    .stat-card.co2 { border-left: 4px solid #198754; }
    .stat-card.ph { border-left: 4px solid #6f42c1; }
    .stat-card.niveauNutriments { border-left: 4px solid #fd7e14; }
  `]
})
export class StadisticsComponent {
  @Input() idInvernadero: string = '';
  @Input() stats: DailyStat[] = [];

  getStatIcon(type: string): string {
    const icons: {[key: string]: string} = {
      'temperature': 'bi bi-thermometer-half',
      'humidite': 'bi bi-droplet',
      'lumiere': 'bi bi-brightness-high',
      'co2': 'bi bi-cloud',
      'ph': 'bi bi-droplet-half',
      'niveauNutriments': 'bi bi-flower1'
    };
    return icons[type] || 'bi bi-info-circle';
  }

  getStatLabel(type: string): string {
    const labels: {[key: string]: string} = {
      'temperature': 'Température',
      'humidite': 'Humidité',
      'lumiere': 'Lumière',
      'co2': 'CO²',
      'ph': 'pH',
      'niveauNutriments': 'Nutriments'
    };
    return labels[type] || type;
  }

  getStatCardClass(stat: DailyStat): string {
    return stat.type;
  }
}