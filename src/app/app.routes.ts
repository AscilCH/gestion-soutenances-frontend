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
  },
  { path: 'etudiants',
    loadComponent: () => import('./features/etudiants/etudiants').then(m => m.EtudiantsComponent)
  },
  { path: 'enseignants',
    loadComponent: () => import('./features/enseignants/enseignants').then(m => m.EnseignantsComponent)
  },
  {
    path: 'enseignants/edit/:id', // The :id catches the specific teacher's ID
    loadComponent: () => import('./features/enseignants/edit-enseignant/edit-enseignant').then(m => m.EditEnseignantComponent)
  },
  {
    path: 'etudiants/edit/:id', // The :id allows you to pass the student's ID in the URL
    loadComponent: () => import('./features/etudiants/edit-etudiant/edit-etudiant').then(m => m.EditEtudiantComponent)
  }
];
