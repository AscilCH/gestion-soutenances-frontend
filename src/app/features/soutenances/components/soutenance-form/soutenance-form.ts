import { Component, EventEmitter, Output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SoutenanceService } from '../../../../core/services/soutenance.service';

export interface Person {
  id: number;
  nom: string;
  prenom: string;
}

@Component({
  selector: 'app-soutenance-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './soutenance-form.html'
})
export class SoutenanceForm implements OnInit {
  private fb = inject(FormBuilder);
  private soutenanceService = inject(SoutenanceService);

  @Output() closeForm = new EventEmitter<void>();
  @Output() formSaved = new EventEmitter<void>();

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

  createForm = this.fb.group({
    sujet: ['', [Validators.required, Validators.minLength(5)]],
    etudiantSearch: [''],
    encadrantSearch: ['']
  });

  ngOnInit() {
    this.createForm.get('etudiantSearch')?.valueChanges.subscribe(val => {
      this.selectedEtudiant = null;
      if (!val) { 
        this.filteredEtudiants = []; 
        return; 
      }
      const search = val.toLowerCase();
      this.filteredEtudiants = this.mockEtudiants.filter(e => 
        e.nom.toLowerCase().includes(search) || e.prenom.toLowerCase().includes(search)
      );
    });

    this.createForm.get('encadrantSearch')?.valueChanges.subscribe(val => {
      this.selectedEnseignant = null;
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

  selectEtudiant(e: Person) {
    this.selectedEtudiant = e;
    this.createForm.patchValue({ etudiantSearch: `${e.nom} ${e.prenom}` }, { emitEvent: false });
    this.showEtudiantDropdown = false;
  }

  selectEnseignant(e: Person) {
    this.selectedEnseignant = e;
    this.createForm.patchValue({ encadrantSearch: `${e.nom} ${e.prenom}` }, { emitEvent: false });
    this.showEnseignantDropdown = false;
  }

  hideEtudiantDropdown() {
    setTimeout(() => this.showEtudiantDropdown = false, 200);
  }

  hideEnseignantDropdown() {
    setTimeout(() => this.showEnseignantDropdown = false, 200);
  }

  isFormReady(): boolean {
    return this.createForm.valid && this.selectedEtudiant !== null && this.selectedEnseignant !== null;
  }

  onSubmit() {
    if (this.isFormReady()) {
      const payload = {
        sujet: this.createForm.value.sujet!,
        etudiant: { nom: this.selectedEtudiant!.nom, prenom: this.selectedEtudiant!.prenom },
        encadrant: { nom: this.selectedEnseignant!.nom, prenom: this.selectedEnseignant!.prenom },
        statut: 'Créée' as const
      };

      this.soutenanceService.create(payload).subscribe({
        next: () => {
          this.formSaved.emit();
          this.closeForm.emit();
        },
        error: (err) => console.error(err)
      });
    }
  }

  onCancel() {
    this.closeForm.emit();
  }
}