import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError } from 'rxjs';
import { API_ROUTES } from '../config/api-routes.config';

export interface Etudiant {
  idEtudiant?: number;
  nom: string;
  prenom: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class EtudiantService {
  private http = inject(HttpClient);

  getAll(): Observable<Etudiant[]> {
    return this.http.get<Etudiant[]>(API_ROUTES.ETUDIANTS).pipe(
      catchError(() => {
        console.warn('⚠️ API down. Loaded Mock Etudiants.');
        return of([]);
      })
    );
  }

  create(etudiant: Etudiant): Observable<Etudiant> {
    return this.http.post<Etudiant>(API_ROUTES.ETUDIANTS, etudiant);
  }

  update(id: number, etudiant: Etudiant): Observable<Etudiant> {
    return this.http.put<Etudiant>(`${API_ROUTES.ETUDIANTS}/${id}`, etudiant);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_ROUTES.ETUDIANTS}/${id}`);
  }
  getById(id: number): Observable<Etudiant> {
    return this.http.get<Etudiant>(`${API_ROUTES.ETUDIANTS}/${id}`);
  }
}
