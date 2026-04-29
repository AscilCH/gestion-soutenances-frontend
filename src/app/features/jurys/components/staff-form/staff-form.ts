import { Component, EventEmitter, Output, Input, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JuryService, StaffMember } from '../../../../core/services/jurys.service';

@Component({
  selector: 'app-staff-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './staff-form.html' // Vérifie juste que le nom correspond bien à ton fichier HTML
})
export class StaffFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private juryService = inject(JuryService);

  // VOILÀ CE QUI ENLEVERA TON ERREUR ROUGE :
  @Input() staff: StaffMember | null = null; 

  @Output() closeForm = new EventEmitter<void>();
  @Output() formSaved = new EventEmitter<void>();

  // Initialisation du formulaire
  staffForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    department: ['', Validators.required],
    role: ['', Validators.required]
  });

  departments = ['Computer Science', 'Software Engineering', 'Data Science', 'Mathematics', 'Physics'];
  roles = ['Jury President', 'Supervisor', 'Examiner', 'Coach', 'External Expert'];

  ngOnInit() {
    // Si on a cliqué sur "Modifier" (donc this.staff n'est pas null), on pré-remplit les champs !
    if (this.staff) {
      const names = this.staff.name.split(' ');
      const firstName = names[0];
      const lastName = names.slice(1).join(' '); // Gère les noms composés

      this.staffForm.patchValue({
        firstName: firstName,
        lastName: lastName,
        department: this.staff.department,
        role: this.staff.role
      });
    }
  }

  onSubmit() {
    if (this.staffForm.valid) {
      const formValue = this.staffForm.value;
      
      const payload = {
        name: `${formValue.firstName} ${formValue.lastName}`,
        department: formValue.department!,
        role: formValue.role!
      };

      // Note : Pour l'instant on utilise create() pour l'ajout et la modification.
      // On pourra créer une méthode update() dans le service plus tard si besoin !
      this.juryService.create(payload).subscribe({
        next: () => {
          this.formSaved.emit();
          this.closeForm.emit();
        },
        error: (err) => console.error("Erreur lors de l'enregistrement", err)
      });
    }
  }

  onCancel() {
    this.closeForm.emit();
  }
}