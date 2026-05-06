import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router , RouterModule } from '@angular/router'; // Added Router
import { EnseignantService, Enseignant } from '../../core/services/enseignant.service';

@Component({
  selector: 'app-enseignants',
  standalone: true,
  imports: [CommonModule, FormsModule , RouterModule],
  templateUrl: './enseignants.html'
})
export class EnseignantsComponent implements OnInit {
  enseignants: Enseignant[] = [];
  isLoading = true;
  isAddModalOpen = false; // Renamed for clarity
  newEnseignant: Enseignant = { nom: '', prenom: '', grade: '' };

  private enseignantService = inject(EnseignantService);
  private router = inject(Router); // Inject Router for navigation

  ngOnInit(): void {
    this.loadEnseignants();
  }

  loadEnseignants(): void {
    this.isLoading = true;
    this.enseignantService.getAll().subscribe({
      next: (data) => {
        this.enseignants = data;
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  // --- ADD VIA MODAL ---
  openAddModal(): void {
    this.newEnseignant = { nom: '', prenom: '', grade: '' };
    this.isAddModalOpen = true;
  }

  saveNewEnseignant(): void {
    this.enseignantService.create(this.newEnseignant).subscribe(() => {
      this.loadEnseignants();
      this.isAddModalOpen = false;
    });
  }

  // --- EDIT VIA ROUTE ---
  // We no longer need openEditModal here;
  // the HTML [routerLink] handles the navigation to the Edit page.

  deleteEnseignant(id: number | undefined): void {
    if (id && confirm('Êtes-vous sûr de vouloir supprimer cet enseignant ?')) {
      this.enseignantService.delete(id).subscribe(() => {
        this.loadEnseignants();
      });
    }
  }
}
