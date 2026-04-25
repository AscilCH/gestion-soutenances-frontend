import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JuryService } from '../../core/services/jurys.service';

@Component({
  selector: 'app-jurys',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './jurys.html'
})
export class JurysComponent implements OnInit {
  staffList: any[] = [];
  isLoading = true;

  constructor(private juryService: JuryService) {}

  ngOnInit(): void {
    this.loadStaff();
  }

  loadStaff(): void {
    this.isLoading = true;
    this.juryService.getAll().subscribe({
      next: (data) => {
        this.staffList = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des jurys', err);
        this.isLoading = false;
      }
    });
  }
}