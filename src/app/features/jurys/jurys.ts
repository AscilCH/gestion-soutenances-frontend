import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JuryService, StaffMember } from '../../core/services/jurys.service';
// 1. IMPORT IMPORTANT ICI
import { StaffFormComponent } from './components/staff-form/staff-form';

@Component({
  selector: 'app-jurys',
  standalone: true,
  // 2. AJOUT DU COMPOSANT ICI
  imports: [CommonModule, StaffFormComponent],
  templateUrl: './jurys.html'
})
export class JurysComponent implements OnInit {
  staffList: StaffMember[] = [];
  isLoading = true;
  searchTerm = '';

  // 3. VARIABLES MANQUANTES POUR LA MODALE
  isModalOpen = false;
  selectedStaff: StaffMember | null = null;

  private juryService = inject(JuryService);

  ngOnInit(): void {
    this.loadStaff();
  }

  loadStaff(): void {
    this.isLoading = true;
    this.juryService.getAll().subscribe({
      next: (data) => {
        this.staffList = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des jurys', err);
        this.isLoading = false;
      }
    });
  }

  get filteredStaff(): StaffMember[] {
    if (!this.searchTerm) return this.staffList;
    const term = this.searchTerm.toLowerCase();
    return this.staffList.filter(staff => 
      staff.name.toLowerCase().includes(term) ||
      staff.department.toLowerCase().includes(term) ||
      staff.role.toLowerCase().includes(term)
    );
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
  }

  // 4. FONCTIONS MANQUANTES
  openCreateModal(): void {
    this.selectedStaff = null; // Vide pour une création
    this.isModalOpen = true;
  }

  openEditModal(staff: StaffMember): void {
    this.selectedStaff = staff; // Pré-rempli pour une modification
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedStaff = null;
  }

  deleteStaff(id: string): void {
    if (confirm('Are you sure you want to remove this staff member?')) {
      console.log('Suppression du staff', id);
      // Simulation de suppression locale
      this.staffList = this.staffList.filter(s => s.id !== id);
    }
  }

  refreshData(): void {
    this.loadStaff();
  }
}