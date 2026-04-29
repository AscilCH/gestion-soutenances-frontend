import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SoutenanceService, Soutenance } from '../../core/services/soutenance.service';

// Import de toutes nos modales
import { SoutenanceForm } from './components/soutenance-form/soutenance-form';
import { SaisirNotesComponent } from './components/saisir-notes/saisir-notes';
import { ModifierSoutenanceComponent } from './components/modifier-soutenance/modifier-soutenance';
import { PlanifierSoutenanceComponent } from './components/planifier-soutenance/planifier-soutenance';
@Component({
  selector: 'app-soutenances',
  standalone: true,
  imports: [
    CommonModule,
    SoutenanceForm,
    SaisirNotesComponent,
    ModifierSoutenanceComponent,
    PlanifierSoutenanceComponent,
    PlanifierSoutenanceComponent
],
  templateUrl: './soutenances.html'
})
export class SoutenancesComponent implements OnInit {
  soutenances: Soutenance[] = [];
  isLoading = true;
  
  // États d'ouverture des différentes modales
  isCreateModalOpen = false;
  selectedSoutenanceForNotes: Soutenance | null = null;
  selectedSoutenanceForEdit: Soutenance | null = null;
  selectedSoutenanceForPlanning: Soutenance | null = null;

  private soutenanceService = inject(SoutenanceService);

  ngOnInit(): void {
    this.loadSoutenances();
  }

  loadSoutenances(): void {
    this.isLoading = true;
    this.soutenanceService.getAll().subscribe({
      next: (data) => {
        this.soutenances = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  // --- Gestion de la modale de Création (UC-02) ---
  openCreateModal(): void { this.isCreateModalOpen = true; }
  closeCreateModal(): void { this.isCreateModalOpen = false; }

  // --- Gestion de la modale de Saisie des Notes (UC-08) ---
  openSaisirNotesModal(soutenance: Soutenance): void { this.selectedSoutenanceForNotes = soutenance; }
  closeSaisirNotesModal(): void { this.selectedSoutenanceForNotes = null; }

  // --- Gestion de la modale de Modification (UC-03) ---
  openEditModal(soutenance: Soutenance): void { this.selectedSoutenanceForEdit = soutenance; }
  closeEditModal(): void { this.selectedSoutenanceForEdit = null; }

  // --- Gestion de la modale de Planification (UC-07) ---
  openPlanifierModal(soutenance: Soutenance): void { this.selectedSoutenanceForPlanning = soutenance; }
  closePlanifierModal(): void { this.selectedSoutenanceForPlanning = null; }

  // --- Rafraîchissement & Suppression ---
  refreshData(): void {
    this.loadSoutenances();
  }

  deleteSoutenance(id: number | undefined): void {
    if (id && confirm('Êtes-vous sûr de vouloir supprimer cette soutenance ?')) {
      this.soutenanceService.delete(id).subscribe(() => {
        this.loadSoutenances();
      });
    }
  }
}