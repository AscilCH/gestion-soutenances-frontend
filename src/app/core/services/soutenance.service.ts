import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError } from 'rxjs';
import { API_ROUTES } from '../config/api-routes.config';

// 1. Interfaces based on our Class Diagram
export interface Etudiant {
  idEtudiant?: number;
  nom: string;
  prenom: string;
}

export interface Enseignant {
  idEnseignant?: number;
  nom: string;
  prenom: string;
}

export interface Soutenance {
  idSoutenance?: number;
  sujet: string;
  moyenne?: number;
  mention?: string;
  etudiant: Etudiant;
  encadrant: Enseignant;
  date?: string;
  heureDebut?: string;
  heureFin?: string;
  salle?: any; // To be typed properly in salle interface
  jury?: any;  // To be typed properly in jury interface
  statut: 'Créée' | 'Planifiée' | 'Résultats publiés';
}

@Injectable({
  providedIn: 'root'
})
export class SoutenanceService {
  
  // Using the newer inject() approach for standalone components
  private http = inject(HttpClient);

  // Local memory for mock data
  private mockSoutenances: Soutenance[] = [
    { 
      idSoutenance: 1, 
      sujet: 'Padel Court System', 
      moyenne: 0, 
      mention: 'PENDING', 
      etudiant: { nom: 'C.', prenom: 'Ascil' }, 
      encadrant: { nom: 'Kharrat', prenom: 'Ahmed' },
      date: '2026-04-12',
      statut: 'Créée'
    },
    { 
      idSoutenance: 2, 
      sujet: 'Blood Smear AI', 
      moyenne: 0, 
      mention: 'PENDING', 
      etudiant: { nom: 'M.', prenom: 'Ahmed' }, 
      encadrant: { nom: 'Jallouli', prenom: 'Rim' },
      date: '2026-04-14',
      statut: 'Créée'
    }
  ];

  // ==========================================
  // CRUD OPERATIONS (UC-02, UC-03, UC-06)
  // ==========================================

  getAll(): Observable<Soutenance[]> {
    return this.http.get<Soutenance[]>(API_ROUTES.SOUTENANCES).pipe(
      catchError(() => {
        console.warn('⚠️ API down. Loaded Mock Soutenances.');
        return of([...this.mockSoutenances]);
      })
    );
  }

  getById(id: number): Observable<Soutenance | undefined> {
    return this.http.get<Soutenance>(`${API_ROUTES.SOUTENANCES}/${id}`).pipe(
      catchError(() => {
        const item = this.mockSoutenances.find(s => s.idSoutenance === id);
        return of(item);
      })
    );
  }

  create(soutenance: Soutenance): Observable<Soutenance> {
    return this.http.post<Soutenance>(API_ROUTES.SOUTENANCES, soutenance).pipe(
      catchError(() => {
        console.warn('⚠️ API down. Mock Created Soutenance.');
        const newSoutenance = { ...soutenance, idSoutenance: Math.floor(Math.random() * 1000), statut: 'Créée' as const };
        this.mockSoutenances.push(newSoutenance);
        return of(newSoutenance);
      })
    );
  }

  update(id: number, soutenance: Partial<Soutenance>): Observable<Soutenance> {
    return this.http.put<Soutenance>(`${API_ROUTES.SOUTENANCES}/${id}`, soutenance).pipe(
      catchError(() => {
        console.warn(`⚠️ API down. Mock Updated Soutenance ${id}.`);
        const index = this.mockSoutenances.findIndex(s => s.idSoutenance === id);
        if (index !== -1) {
          this.mockSoutenances[index] = { ...this.mockSoutenances[index], ...soutenance };
          return of(this.mockSoutenances[index]);
        }
        throw new Error('Soutenance not found in mock');
      })
    );
  }

  delete(id: number): Observable<boolean> {
    return this.http.delete<boolean>(`${API_ROUTES.SOUTENANCES}/${id}`).pipe(
      catchError(() => {
        console.warn(`⚠️ API down. Mock Deleted Soutenance ${id}.`);
        this.mockSoutenances = this.mockSoutenances.filter(s => s.idSoutenance !== id);
        return of(true);
      })
    );
  }

  // ==========================================
  // BUSINESS LOGIC: UC-07 PLANIFICATION
  // ==========================================
  
  planifier(idSoutenance: number, payload: { idSalle: number, date: string, heureDebut: string, heureFin: string, idJury: number }): Observable<Soutenance> {
    // In a real API, this might be a POST to /soutenances/{id}/planifier
    return this.http.post<Soutenance>(`${API_ROUTES.SOUTENANCES}/${idSoutenance}/planifier`, payload).pipe(
      catchError(() => {
        console.warn(`⚠️ API down. Mock Planification for Soutenance ${idSoutenance}.`);
        const index = this.mockSoutenances.findIndex(s => s.idSoutenance === idSoutenance);
        if (index !== -1) {
          // Update the mock state to reflect the scheduling
          this.mockSoutenances[index].date = payload.date;
          this.mockSoutenances[index].heureDebut = payload.heureDebut;
          this.mockSoutenances[index].heureFin = payload.heureFin;
          this.mockSoutenances[index].statut = 'Planifiée';
          return of(this.mockSoutenances[index]);
        }
        throw new Error('Soutenance not found for planification');
      })
    );
  }
  // ==========================================
  // BUSINESS LOGIC: UC-08 SAISIR LES NOTES
  // ==========================================

  saisirNotes(idSoutenance: number, payload: { notePresident: number, noteRapporteur: number, noteExaminateur: number }): Observable<Soutenance> {
    // In a real API, this might be a POST to /soutenances/{id}/notes
    return this.http.post<Soutenance>(`${API_ROUTES.SOUTENANCES}/${idSoutenance}/notes`, payload).pipe(
      catchError(() => {
        console.warn(`⚠️ API down. Mock Note Saisie for Soutenance ${idSoutenance}.`);
        
        const index = this.mockSoutenances.findIndex(s => s.idSoutenance === idSoutenance);
        if (index !== -1) {
          // 1. Calculer la moyenne
          const moyenne = (payload.notePresident + payload.noteRapporteur + payload.noteExaminateur) / 3;
          
          // 2. Déterminer la mention
          let mention = 'Passable';
          if (moyenne >= 16) mention = 'Très Bien';
          else if (moyenne >= 14) mention = 'Bien';
          else if (moyenne >= 12) mention = 'Assez Bien';

          // 3. Mettre à jour l'état mocké
          this.mockSoutenances[index].moyenne = parseFloat(moyenne.toFixed(2));
          this.mockSoutenances[index].mention = mention;
          this.mockSoutenances[index].statut = 'Résultats publiés'; // Changement d'état
          
          return of(this.mockSoutenances[index]);
        }
        throw new Error('Soutenance not found for note entry');
      })
    );
  }
}