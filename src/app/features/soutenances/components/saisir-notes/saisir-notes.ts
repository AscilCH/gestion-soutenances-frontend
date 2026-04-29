import { Component, EventEmitter, Input, Output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SoutenanceService, Soutenance } from '../../../../core/services/soutenance.service';

@Component({
  selector: 'app-saisir-notes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './saisir-notes.html'
})
export class SaisirNotesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private soutenanceService = inject(SoutenanceService);

  @Input() soutenance!: Soutenance;
  @Output() closeForm = new EventEmitter<void>();
  @Output() notesSaved = new EventEmitter<void>();

  notesForm = this.fb.group({
    notePresident: ['', [Validators.required, Validators.min(0), Validators.max(20)]],
    noteRapporteur: ['', [Validators.required, Validators.min(0), Validators.max(20)]],
    noteExaminateur: ['', [Validators.required, Validators.min(0), Validators.max(20)]]
  });

  ngOnInit() {
    if (!this.soutenance) {
      this.onCancel();
    }
  }

  onSubmit() {
      if (this.notesForm.valid) {
        
        // ⚠️ Avertissement de sécurité avant la validation finale
        const isConfirmed = confirm(
          "Êtes-vous sûr des notes saisies ?\n\n" +
          "Vérifiez bien, car une fois validées, la soutenance sera clôturée et AUCUNE modification ne sera possible."
        );

        // On n'envoie la requête que si l'utilisateur clique sur "OK"
        if (isConfirmed) {
          const payload = {
            notePresident: Number(this.notesForm.value.notePresident),
            noteRapporteur: Number(this.notesForm.value.noteRapporteur),
            noteExaminateur: Number(this.notesForm.value.noteExaminateur)
          };

          this.soutenanceService.saisirNotes(this.soutenance.idSoutenance!, payload).subscribe({
            next: () => {
              this.notesSaved.emit();
              this.closeForm.emit();
            },
            error: (err) => console.error("Erreur lors de la saisie des notes:", err)
          });
        }
      }
    }

  onCancel() {
    this.closeForm.emit();
  }
}