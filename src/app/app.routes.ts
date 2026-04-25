import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./features/dashboard/dashboard').then(m => m.DashboardComponent) 
  },
  { 
    path: 'soutenances', 
    // FIXED: Changed m.Soutenances to m.SoutenancesComponent
    loadComponent: () => import('./features/soutenances/soutenances').then(m => m.SoutenancesComponent) 
  },
  { 
    path: 'jurys', 
    // FIXED: Changed m.Jurys to m.JurysComponent
    loadComponent: () => import('./features/jurys/jurys').then(m => m.JurysComponent) 
  },
  { 
    path: 'planning', 
    loadComponent: () => import('./features/salles/salles').then(m => m.SallesComponent) 
  }
];