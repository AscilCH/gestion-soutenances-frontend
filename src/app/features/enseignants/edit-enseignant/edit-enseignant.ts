import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EnseignantService, Enseignant } from '../../../core/services/enseignant.service';

@Component({
  selector: 'app-edit-enseignant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-enseignant.html'
})
export class EditEnseignantComponent implements OnInit {
  enseignant: Enseignant = { nom: '', prenom: '', grade: '' };
  private enseignantService = inject(EnseignantService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.enseignantService.getById(id).subscribe(data => this.enseignant = data);
  }

  save(): void {
    if (this.enseignant.idEnseignant) {
      this.enseignantService.update(this.enseignant.idEnseignant, this.enseignant).subscribe(() => {
        this.router.navigate(['/enseignants']);
      });
    }
  }
}
