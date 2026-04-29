import { Component, EventEmitter, Input, Output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SoutenanceService, Soutenance } from '../../../../core/services/soutenance.service';

export interface Person {
  id: number;
  nom: string;
  prenom: string;
}

@Component({
  selector: 'app-planifier-soutenance',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './planifier-soutenance.html'
})
export class PlanifierSoutenanceComponent implements OnInit {
  private fb = inject(FormBuilder);
  private soutenanceService = inject(SoutenanceService);

  @Input() soutenance!: Soutenance;
  @Output() closeForm = new EventEmitter<void>();
  @Output() formSaved = new EventEmitter<void>();

  mockSalles = [
    { id: 1, nomSalle: 'Amphi 1', capacite: 150 },
    { id: 2, nomSalle: 'Amphi 2', capacite: 100 },
    { id: 3, nomSalle: 'Salle B12', capacite: 30 }
  ];

  mockEnseignants: Person[] = [
    { id: 1, nom: 'Kharrat', prenom: 'Ahmed' },
    { id: 2, nom: 'Jallouli', prenom: 'Rim' },
    { id: 3, nom: 'Wali', prenom: 'Ali' },
    { id: 4, nom: 'Taktak', prenom: 'Raouia' }
  ];

  // Variables pour l'autocomplétion (Trie)
  selectedPresident: Person | null = null;
  selectedRapporteur: Person | null = null;
  selectedExaminateur: Person | null = null;

  filteredPresidents: Person[] = [];
  filteredRapporteurs: Person[] = [];
  filteredExaminateurs: Person[] = [];

  showPresidentDropdown = false;
  showRapporteurDropdown = false;
  showExaminateurDropdown = false;

  planifierForm = this.fb.group({
    date: ['', Validators.required],
    heureDebut: ['', Validators.required],
    idSalle: ['', Validators.required],
    presidentSearch: [''],
    rapporteurSearch: [''],
    examinateurSearch: ['']
  });

  ngOnInit() {
    if (!this.soutenance) {
      this.onCancel();
      return;
    }

    // --- MODE ÉDITION : Pré-remplir les données si la soutenance est déjà planifiée ---
    if (this.soutenance.statut === 'Planifiée' || this.soutenance.date) {
      this.planifierForm.patchValue({
        date: this.soutenance.date || '',
        heureDebut: this.soutenance.heureDebut || '',
        idSalle: this.soutenance.salle?.id || ''
      });

      // Restaurer le jury s'il existe
      if (this.soutenance.jury) {
        if (this.soutenance.jury.president) this.selectPresident(this.soutenance.jury.president);
        if (this.soutenance.jury.rapporteur) this.selectRapporteur(this.soutenance.jury.rapporteur);
        if (this.soutenance.jury.examinateur) this.selectExaminateur(this.soutenance.jury.examinateur);
      }
    }

    // --- Initialiser les listeners de recherche ---
    this.setupSearch('presidentSearch', (filtered) => this.filteredPresidents = filtered, () => this.selectedPresident = null, () => this.selectedPresident);
    this.setupSearch('rapporteurSearch', (filtered) => this.filteredRapporteurs = filtered, () => this.selectedRapporteur = null, () => this.selectedRapporteur);
    this.setupSearch('examinateurSearch', (filtered) => this.filteredExaminateurs = filtered, () => this.selectedExaminateur = null, () => this.selectedExaminateur);
  }

  setupSearch(controlName: string, updateList: (list: Person[]) => void, clearSelection: () => void, getSelection: () => Person | null) {
    this.planifierForm.get(controlName)?.valueChanges.subscribe(val => {
      const selection = getSelection();
      if (selection && val !== `${selection.nom} ${selection.prenom}`) {
        clearSelection(); // Annuler si l'utilisateur modifie la sélection validée
      }
      if (!val) { 
        updateList([]); 
        return; 
      }
      const search = val.toLowerCase();
      updateList(this.mockEnseignants.filter(e => 
        e.nom.toLowerCase().includes(search) || e.prenom.toLowerCase().includes(search)
      ));
    });
  }

  // --- Fonctions de sélection ---
  selectPresident(e: Person) {
    this.selectedPresident = e;
    this.planifierForm.patchValue({ presidentSearch: `${e.nom} ${e.prenom}` }, { emitEvent: false });
    this.showPresidentDropdown = false;
  }

  selectRapporteur(e: Person) {
    this.selectedRapporteur = e;
    this.planifierForm.patchValue({ rapporteurSearch: `${e.nom} ${e.prenom}` }, { emitEvent: false });
    this.showRapporteurDropdown = false;
  }

  selectExaminateur(e: Person) {
    this.selectedExaminateur = e;
    this.planifierForm.patchValue({ examinateurSearch: `${e.nom} ${e.prenom}` }, { emitEvent: false });
    this.showExaminateurDropdown = false;
  }

  hideDropdown(type: 'president' | 'rapporteur' | 'examinateur') {
    setTimeout(() => {
      if (type === 'president') this.showPresidentDropdown = false;
      if (type === 'rapporteur') this.showRapporteurDropdown = false;
      if (type === 'examinateur') this.showExaminateurDropdown = false;
    }, 200);
  }

  isFormReady(): boolean {
    return this.planifierForm.valid && 
           this.selectedPresident !== null && 
           this.selectedRapporteur !== null && 
           this.selectedExaminateur !== null;
  }

  onSubmit() {
    if (this.isFormReady()) {
      const formValue = this.planifierForm.value;
      
      const juryIds = new Set([this.selectedPresident!.id, this.selectedRapporteur!.id, this.selectedExaminateur!.id]);
      if (juryIds.size < 3) {
        alert("Erreur : Un enseignant ne peut pas cumuler plusieurs rôles dans le même jury.");
        return;
      }

      const salleSelected = this.mockSalles.find(s => s.id === Number(formValue.idSalle));

      const payload: Partial<Soutenance> = {
        date: formValue.date!,
        heureDebut: formValue.heureDebut!,
        salle: salleSelected,
        jury: {
          president: this.selectedPresident,
          rapporteur: this.selectedRapporteur,
          examinateur: this.selectedExaminateur
        },
        statut: 'Planifiée' as const
      };

      this.soutenanceService.update(this.soutenance.idSoutenance!, payload).subscribe({
        next: () => {
          this.formSaved.emit();
          this.closeForm.emit();
        },
        error: (err) => console.error("Erreur de planification:", err)
      });
    }
  }

  onCancel() {
    this.closeForm.emit();
  }
}