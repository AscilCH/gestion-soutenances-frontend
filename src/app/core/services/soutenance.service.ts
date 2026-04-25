import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError, tap } from 'rxjs';
import { API_ROUTES } from '../config/api-routes.config';

@Injectable({
  providedIn: 'root'
})
export class SoutenanceService {
  
  // Local memory for mock data so UI updates work even without the backend
  private mockSoutenances: any[] = [
    { idSoutenance: 1, sujet: 'Padel Court System', moyenne: 0, mention: 'PENDING', etudiant: 'Ascil C.', date: '2026-04-12' },
    { idSoutenance: 2, sujet: 'Blood Smear AI', moyenne: 0, mention: 'PENDING', etudiant: 'Ahmed M.', date: '2026-04-14' }
  ];

  constructor(private http: HttpClient) {}

  // 1. READ ALL (GET)
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(API_ROUTES.SOUTENANCES).pipe(
      catchError(() => {
        console.warn('⚠️ API down. Loaded Mock Soutenances.');
        return of([...this.mockSoutenances]);
      })
    );
  }

  // 2. READ ONE (GET)
  getById(id: number): Observable<any> {
    return this.http.get<any>(`${API_ROUTES.SOUTENANCES}/${id}`).pipe(
      catchError(() => {
        const item = this.mockSoutenances.find(s => s.idSoutenance === id);
        return of(item);
      })
    );
  }

  // 3. CREATE (POST)
  create(soutenance: any): Observable<any> {
    return this.http.post<any>(API_ROUTES.SOUTENANCES, soutenance).pipe(
      catchError(() => {
        console.warn('⚠️ API down. Mock Created Soutenance.');
        // Generate a fake ID and save to local mock memory
        const newSoutenance = { ...soutenance, idSoutenance: Math.floor(Math.random() * 1000) };
        this.mockSoutenances.push(newSoutenance);
        return of(newSoutenance);
      })
    );
  }

  // 4. UPDATE (PUT)
  update(id: number, soutenance: any): Observable<any> {
    return this.http.put<any>(`${API_ROUTES.SOUTENANCES}/${id}`, soutenance).pipe(
      catchError(() => {
        console.warn(`⚠️ API down. Mock Updated Soutenance ${id}.`);
        const index = this.mockSoutenances.findIndex(s => s.idSoutenance === id);
        if (index !== -1) {
          this.mockSoutenances[index] = { ...this.mockSoutenances[index], ...soutenance };
        }
        return of(this.mockSoutenances[index]);
      })
    );
  }

  // 5. DELETE (DELETE)
  delete(id: number): Observable<boolean> {
    return this.http.delete<boolean>(`${API_ROUTES.SOUTENANCES}/${id}`).pipe(
      catchError(() => {
        console.warn(`⚠️ API down. Mock Deleted Soutenance ${id}.`);
        this.mockSoutenances = this.mockSoutenances.filter(s => s.idSoutenance !== id);
        return of(true);
      })
    );
  }
}