import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private config = {
    apiUrl: 'http://localhost:3000/api',
    production: false
  };

  constructor() { }

  getApiUrl(): string {
    return this.config.apiUrl;
  }

  isProduction(): boolean {
    return this.config.production;
  }
}