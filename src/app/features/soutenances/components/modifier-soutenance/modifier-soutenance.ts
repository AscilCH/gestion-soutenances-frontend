import { Component, EventEmitter, Input, Output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SoutenanceService, Soutenance } from '../../../../core/services/soutenance.service';

// Déclaration locale de l'interface pour éviter les erreurs d'import
export interface Person {
  id: number;
  nom: string;
  prenom: string;
}

@Component({
  selector: 'app-modifier-soutenance',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './modifier-soutenance.html'
})
export class ModifierSoutenanceComponent implements OnInit {
  private fb = inject(FormBuilder);
  private soutenanceService = inject(SoutenanceService);

  @Input() soutenance!: Soutenance;
  @Output() closeForm = new EventEmitter<void>();
  @Output() formSaved = new EventEmitter<void>();

  // Listes factices pour la recherche (à remplacer par des appels API)
  mockEtudiants: Person[] = [
    { id: 1, nom: 'Chtioui', prenom: 'Ascil' },
    { id: 2, nom: 'Ben Ali', prenom: 'Ahmed' },
    { id: 3, nom: 'Trabelsi', prenom: 'Sami' },
    { id: 4, nom: 'Masmoudi', prenom: 'Youssef' }
  ];

  mockEnseignants: Person[] = [
    { id: 1, nom: 'Kharrat', prenom: 'Ahmed' },
    { id: 2, nom: 'Jallouli', prenom: 'Rim' },
    { id: 3, nom: 'Wali', prenom: 'Ali' },
    { id: 4, nom: 'Taktak', prenom: 'Raouia' }
  ];

  filteredEtudiants: Person[] = [];
  filteredEnseignants: Person[] = [];

  selectedEtudiant: Person | null = null;
  selectedEnseignant: Person | null = null;

  showEtudiantDropdown = false;
  showEnseignantDropdown = false;

  // On utilise "Search" au lieu des champs séparés
  editForm = this.fb.group({
    sujet: ['', [Validators.required, Validators.minLength(5)]],
    etudiantSearch: [''],
    encadrantSearch: ['']
  });

  ngOnInit() {
    if (this.soutenance) {
      // 1. Pré-sélectionner les personnes actuelles de la soutenance
      this.selectedEtudiant = { id: 0, nom: this.soutenance.etudiant.nom, prenom: this.soutenance.etudiant.prenom };
      this.selectedEnseignant = { id: 0, nom: this.soutenance.encadrant.nom, prenom: this.soutenance.encadrant.prenom };

      // 2. Remplir le formulaire avec leurs noms complets
      this.editForm.patchValue({
        sujet: this.soutenance.sujet,
        etudiantSearch: `${this.soutenance.etudiant.nom} ${this.soutenance.etudiant.prenom}`,
        encadrantSearch: `${this.soutenance.encadrant.nom} ${this.soutenance.encadrant.prenom}`
      });
    }

    // --- Écouteurs pour la recherche dynamique ---
    this.editForm.get('etudiantSearch')?.valueChanges.subscribe(val => {
      // Si l'utilisateur efface ou modifie le texte, on annule la sélection validée
      if (this.selectedEtudiant && val !== `${this.selectedEtudiant.nom} ${this.selectedEtudiant.prenom}`) {
        this.selectedEtudiant = null;
      }
      if (!val) { 
        this.filteredEtudiants = []; 
        return; 
      }
      const search = val.toLowerCase();
      this.filteredEtudiants = this.mockEtudiants.filter(e => 
        e.nom.toLowerCase().includes(search) || e.prenom.toLowerCase().includes(search)
      );
    });

    this.editForm.get('encadrantSearch')?.valueChanges.subscribe(val => {
      if (this.selectedEnseignant && val !== `${this.selectedEnseignant.nom} ${this.selectedEnseignant.prenom}`) {
        this.selectedEnseignant = null;
      }
      if (!val) { 
        this.filteredEnseignants = []; 
        return; 
      }
      const search = val.toLowerCase();
      this.filteredEnseignants = this.mockEnseignants.filter(e => 
        e.nom.toLowerCase().includes(search) || e.prenom.toLowerCase().includes(search)
      );
    });
  }

  // --- Fonctions de sélection ---
  selectEtudiant(e: Person) {
    this.selectedEtudiant = e;
    this.editForm.patchValue({ etudiantSearch: `${e.nom} ${e.prenom}` }, { emitEvent: false });
    this.showEtudiantDropdown = false;
  }

  selectEnseignant(e: Person) {
    this.selectedEnseignant = e;
    this.editForm.patchValue({ encadrantSearch: `${e.nom} ${e.prenom}` }, { emitEvent: false });
    this.showEnseignantDropdown = false;
  }

  hideEtudiantDropdown() {
    setTimeout(() => this.showEtudiantDropdown = false, 200);
  }

  hideEnseignantDropdown() {
    setTimeout(() => this.showEnseignantDropdown = false, 200);
  }

  isFormReady(): boolean {
    return this.editForm.valid && this.selectedEtudiant !== null && this.selectedEnseignant !== null;
  }

  // --- Soumission ---
  onSubmit() {
    if (this.isFormReady()) {
      const payload: Partial<Soutenance> = {
        sujet: this.editForm.value.sujet!,
        etudiant: { nom: this.selectedEtudiant!.nom, prenom: this.selectedEtudiant!.prenom },
        encadrant: { nom: this.selectedEnseignant!.nom, prenom: this.selectedEnseignant!.prenom }
      };

      this.soutenanceService.update(this.soutenance.idSoutenance!, payload).subscribe({
        next: () => {
          this.formSaved.emit();
          this.closeForm.emit();
        },
        error: (err) => console.error('Erreur lors de la modification:', err)
      });
    }
  }

  onCancel() {
    this.closeForm.emit();
  }
}