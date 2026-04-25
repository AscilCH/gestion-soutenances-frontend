import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError } from 'rxjs';

// IMPORTANT : Vérifie que ce chemin correspond bien à ton fichier de config !
import { API_ROUTES } from '../config/api-routes.config'; 

@Injectable({
  providedIn: 'root'
})
export class JuryService {

  // Nos données de secours (Mock Data) au cas où le backend ne répond pas
  private mockStaff = [
    { id: 'PROF-01', name: 'Dr. Sarah Connor', role: 'President', department: 'Artificial Intelligence', status: 'Available', avatarColor: 'from-blue-500 to-cyan-400' },
    { id: 'PROF-02', name: 'Prof. Alan Turing', role: 'Examiner', department: 'Cryptography', status: 'In Defense', avatarColor: 'from-purple-500 to-pink-500' },
    { id: 'PROF-03', name: 'Dr. Ada Lovelace', role: 'Rapporteur', department: 'Software Engineering', status: 'Available', avatarColor: 'from-emerald-400 to-teal-500' },
    { id: 'PROF-04', name: 'Dr. John von Neumann', role: 'President', department: 'Computer Architecture', status: 'Unavailable', avatarColor: 'from-orange-400 to-red-500' },
    { id: 'PROF-05', name: 'Prof. Grace Hopper', role: 'Examiner', department: 'Systems Programming', status: 'Available', avatarColor: 'from-blue-500 to-cyan-400' },
    { id: 'PROF-06', name: 'Dr. Tim Berners-Lee', role: 'Rapporteur', department: 'Web Technologies', status: 'Available', avatarColor: 'from-purple-500 to-pink-500' }
  ];

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(API_ROUTES.JURYS).pipe(
      catchError(() => {
        console.warn('⚠️ Jury API down. Loading Mock Staff.');
        return of(this.mockStaff);
      })
    );
  }
}