import { Component, EventEmitter, Input, Output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SalleService } from '../../../../core/services/salles.service';
import { Salle } from '../../salles'; // Assure-toi que le chemin est bon

@Component({
  selector: 'app-salle-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './salle-form.html'
})
export class SalleFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private salleService = inject(SalleService);

  @Input() salle: Salle | null = null;
  @Output() closeForm = new EventEmitter<void>();
  @Output() formSaved = new EventEmitter<void>();

  salleForm = this.fb.group({
    name: ['', Validators.required],
    type: ['Auditorium', Validators.required],
    capacity: [30, [Validators.required, Validators.min(1)]],
    status: ['Available', Validators.required]
  });

  roomTypes = ['Auditorium', 'Meeting Room', 'Technical Lab', 'Specialized Lab'];
  statuses = ['Available', 'Occupied', 'Maintenance'];

  ngOnInit() {
    if (this.salle) {
      this.salleForm.patchValue({
        name: this.salle.name,
        type: this.salle.type,
        capacity: this.salle.capacity,
        status: this.salle.status
      });
    }
  }

  onSubmit() {
    if (this.salleForm.valid) {
      const payload = this.salleForm.value;

      if (this.salle) {
        // Mode Édition
        this.salleService.update(this.salle.id, payload).subscribe({
          next: () => { this.formSaved.emit(); this.closeForm.emit(); }
        });
      } else {
        // Mode Création
        this.salleService.create(payload).subscribe({
          next: () => { this.formSaved.emit(); this.closeForm.emit(); }
        });
      }
    }
  }

  onCancel() {
    this.closeForm.emit();
  }
}