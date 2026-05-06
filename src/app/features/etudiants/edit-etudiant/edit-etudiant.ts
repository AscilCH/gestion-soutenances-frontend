import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EtudiantService, Etudiant } from '../../../core/services/etudiant.service';

@Component({
  selector: 'app-edit-etudiant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-etudiant.html'
})
export class EditEtudiantComponent implements OnInit {
  etudiant: Etudiant = { nom: '', prenom: '', email: '' };
  private etudiantService = inject(EtudiantService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.etudiantService.getById(id).subscribe(data => this.etudiant = data);
  }

  save(): void {
    if (this.etudiant.idEtudiant) {
      this.etudiantService.update(this.etudiant.idEtudiant, this.etudiant).subscribe(() => {
        this.router.navigate(['/etudiants']);
      });
    }
  }
}
