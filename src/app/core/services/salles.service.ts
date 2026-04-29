import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError } from 'rxjs';
import { API_ROUTES } from '../config/api-routes.config';

@Injectable({
  providedIn: 'root'
})
export class SalleService {

  // Nos fausses salles pour la démo
  private mockSalles = [
    { id: 'RM-A1', name: 'Amphi A', type: 'Auditorium', capacity: 120, status: 'Occupied', currentDefense: 'Padel Court System', equipment: ['Projector', 'Polycom', 'Recording'] },
    { id: 'RM-A2', name: 'Amphi B', type: 'Auditorium', capacity: 100, status: 'Available', currentDefense: null, equipment: ['Projector', 'Microphones'] },
    { id: 'RM-L1', name: 'Lab 1', type: 'Technical Lab', capacity: 30, status: 'Maintenance', currentDefense: null, equipment: ['Workstations', 'Servers', 'VR Headsets'] },
    { id: 'RM-S1', name: 'Salle 102', type: 'Meeting Room', capacity: 15, status: 'Occupied', currentDefense: 'Blood Smear AI', equipment: ['Smartboard', 'Webcam'] },
    { id: 'RM-S2', name: 'Salle 103', type: 'Meeting Room', capacity: 15, status: 'Available', currentDefense: null, equipment: ['Smartboard', 'Webcam'] },
    { id: 'RM-L2', name: 'Lab 3 (AI)', type: 'Specialized Lab', capacity: 25, status: 'Available', currentDefense: null, equipment: ['GPU Cluster', 'Workstations'] }
  ];

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(API_ROUTES.SALLES).pipe(
      catchError(() => {
        console.warn('⚠️ Salles API down. Loading Facility Mock Data.');
        return of(this.mockSalles);
      })
    );
  }
  // À rajouter dans ton SalleService
// On remplace Partial<any> par any pour satisfaire le compilateur strict
  create(salle: any): Observable<any> {
    const newSalle = {
      id: `RM-${Math.floor(Math.random() * 1000)}`,
      name: salle.name,
      type: salle.type,
      capacity: salle.capacity,
      status: salle.status || 'Available',
      currentDefense: null,
      equipment: []
    };
    this.mockSalles.unshift(newSalle);
    return of(newSalle);
  }

update(id: string, salle: any): Observable<any> {
    const index = this.mockSalles.findIndex(s => s.id === id);
    if (index !== -1) {
      this.mockSalles[index] = { ...this.mockSalles[index], ...salle };
    }
    return of(this.mockSalles[index]);
  }

  delete(id: string): Observable<boolean> {
    this.mockSalles = this.mockSalles.filter(s => s.id !== id);
    return of(true);
  }
}