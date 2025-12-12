// src/app/Components/models/StatsInvernaderos.model.ts
export interface DailyStat {
  type: 'temperature' | 'humidite' | 'lumiere' | 'co2' | 'ph' | 'niveauNutriments';
  valeur: number;
  unite: string;
  date: string;
  seuilMin?: number;
  seuilMax?: number;
  etat?: 'normal' | 'alerte' | 'critique';
}

export interface StatsInvernaderos {
  idInvernadero: string;
  stats: DailyStat[];
  dateMaj?: string;
  etatGlobal?: 'excellent' | 'bon' | 'moyen' | 'critique';
  nom?: string;
  localisation?: string;
  superficie?: number;
}