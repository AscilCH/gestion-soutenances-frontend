import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalleService } from '../../core/services/salles.service';

@Component({
  selector: 'app-salles',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './salles.html'
})
export class SallesComponent implements OnInit {
  salles: any[] = [];
  isLoading = true;

  constructor(private salleService: SalleService) {}

  ngOnInit(): void {
    this.loadSalles();
  }

  loadSalles(): void {
    this.isLoading = true;
    this.salleService.getAll().subscribe({
      next: (data) => {
        this.salles = data;
        this.isLoading = false;
      }
    });
  }
}