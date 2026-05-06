import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EtudiantService, Etudiant } from '../../core/services/etudiant.service';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-etudiants',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './etudiants.html'
})
export class EtudiantsComponent implements OnInit {
  etudiants: Etudiant[] = [];
  isLoading = true;
  isModalOpen = false;
  isEditMode = false;
  selectedEtudiant: Etudiant = { nom: '', prenom: '', email: '' };

  private etudiantService = inject(EtudiantService);

  ngOnInit(): void {
    this.loadEtudiants();
  }

  loadEtudiants(): void {
    this.isLoading = true;
    this.etudiantService.getAll().subscribe({
      next: (data) => {
        this.etudiants = data;
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  openCreateModal(): void {
    this.isEditMode = false;
    this.selectedEtudiant = { nom: '', prenom: '', email: '' };
    this.isModalOpen = true;
  }

  openEditModal(etudiant: Etudiant): void {
    this.isEditMode = true;
    this.selectedEtudiant = { ...etudiant };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  saveEtudiant(): void {
    if (this.isEditMode && this.selectedEtudiant.idEtudiant) {
      this.etudiantService.update(this.selectedEtudiant.idEtudiant, this.selectedEtudiant).subscribe(() => {
        this.loadEtudiants();
        this.closeModal();
      });
    } else {
      this.etudiantService.create(this.selectedEtudiant).subscribe(() => {
        this.loadEtudiants();
        this.closeModal();
      });
    }
  }

  deleteEtudiant(id: number | undefined): void {
    if (id && confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ?')) {
      this.etudiantService.delete(id).subscribe(() => {
        this.loadEtudiants();
      });
    }
  }
}
