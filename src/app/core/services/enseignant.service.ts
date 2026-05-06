import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError } from 'rxjs';
import { API_ROUTES } from '../config/api-routes.config';

export interface Enseignant {
  idEnseignant?: number;
  nom: string;
  prenom: string;
  grade: string;
}

@Injectable({
  providedIn: 'root'
})
export class EnseignantService {
  private http = inject(HttpClient);

  getAll(): Observable<Enseignant[]> {
    return this.http.get<Enseignant[]>(API_ROUTES.ENSEIGNANTS).pipe(
      catchError(() => {
        console.warn('⚠️ API down. Loading empty list.');
        return of([]);
      })
    );
  }

  create(enseignant: Enseignant): Observable<Enseignant> {
    return this.http.post<Enseignant>(API_ROUTES.ENSEIGNANTS, enseignant);
  }

  update(id: number, enseignant: Enseignant): Observable<Enseignant> {
    return this.http.put<Enseignant>(`${API_ROUTES.ENSEIGNANTS}/${id}`, enseignant);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_ROUTES.ENSEIGNANTS}/${id}`);
  }
  // Add this method to your service
  getById(id: number): Observable<Enseignant> {
    return this.http.get<Enseignant>(`${API_ROUTES.ENSEIGNANTS}/${id}`);
  }
}
