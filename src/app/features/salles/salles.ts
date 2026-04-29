import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalleService } from '../../core/services/salles.service';
import { SalleFormComponent } from './components/salle-form/salle-form';

export interface Salle {
  id: string;
  name: string;
  type: string;
  capacity: number;
  status: 'Available' | 'Occupied' | 'Maintenance';
  currentDefense: string | null;
  equipment: string[];
}

@Component({
  selector: 'app-salles',
  standalone: true,
  imports: [CommonModule, SalleFormComponent], // Ajout ici
  templateUrl: './salles.html'
})
export class SallesComponent implements OnInit {
  salles: Salle[] = [];
  isLoading = true;

  isModalOpen = false;
  selectedSalle: Salle | null = null;

  private salleService = inject(SalleService);

  ngOnInit(): void { this.loadSalles(); }

  loadSalles(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.salleService.getAll().subscribe({
        next: (data) => { this.salles = data as Salle[]; this.isLoading = false; },
        error: (err) => { console.error('Erreur', err); this.isLoading = false; }
      });
    }, 600);
  }

  openCreateModal(): void {
    this.selectedSalle = null;
    this.isModalOpen = true;
  }

  openEditModal(salle: Salle): void {
    this.selectedSalle = salle;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedSalle = null;
  }

  deleteSalle(id: string): void {
    if (confirm('Are you sure you want to remove this facility?')) {
      this.salleService.delete(id).subscribe(() => {
        this.loadSalles();
      });
    }
  }

  refreshData(): void {
    this.loadSalles();
  }
}