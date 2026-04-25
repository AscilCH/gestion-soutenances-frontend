import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Très important pour le formulaire
import { SoutenanceService } from '../../core/services/soutenance.service';


@Component({
  selector: 'app-soutenances',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './soutenances.html'
})
export class SoutenancesComponent implements OnInit {
  soutenances: any[] = [];
  isLoading = true;
  
  isModalOpen = false;
  
  newDefense = {
    etudiant: '',
    sujet: '',
    date: '',
    salle: '',
    mention: 'PENDING'
  };

  constructor(private soutenanceService: SoutenanceService) {}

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
        console.error('Failed to load data', err);
        this.isLoading = false;
      }
    });
  }

  openModal(): void {
    this.isModalOpen = true;
    this.newDefense = { etudiant: '', sujet: '', date: '', salle: '', mention: 'PENDING' };
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  saveDefense(): void {
    if (!this.newDefense.etudiant || !this.newDefense.sujet) {
      alert('Veuillez remplir au moins le nom et le sujet.');
      return;
    }

    this.soutenanceService.create(this.newDefense).subscribe(() => {
      this.closeModal();
      this.loadSoutenances(); 
    });
  }

  deleteSoutenance(id: number): void {
    if(confirm('Are you sure you want to delete this defense?')) {
      this.soutenanceService.delete(id).subscribe(() => {
        this.loadSoutenances();
      });
    }
  }
}