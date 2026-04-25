import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) 
  },
  { 
    path: 'soutenances', 
    loadComponent: () => import('./features/soutenances/soutenance-list/soutenance-list.component').then(m => m.SoutenanceListComponent) 
  },
  { 
    path: 'jurys', 
    loadComponent: () => import('./features/jurys/jury-manager/jury-manager.component').then(m => m.JuryManagerComponent) 
  },
  { 
    path: 'planning', 
    loadComponent: () => import('./features/salles/planning/planning.component').then(m => m.PlanningComponent) 
  }
];