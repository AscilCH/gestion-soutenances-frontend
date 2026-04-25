import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError } from 'rxjs';
import { API_ROUTES } from '../config/api-routes.config';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  // Fausse data pour le rendu 2030
  private mockSummary = {
    totalDefenses: 142,
    pendingDefenses: 12,
    activeJurys: 18,
    availableRooms: 4,
    systemStatus: 'Optimal',
    upcomingDefenses: [
      { id: '102', student: 'Ascil Chtioui', time: '10:00 AM', room: 'Amphi A', subject: 'Padel Court Ecosystem' },
      { id: '103', student: 'Ahmed M.', time: '14:00 PM', room: 'Salle 102', subject: 'Blood Smear AI' },
      { id: '104', student: 'Sarah K.', time: '16:00 PM', room: 'Amphi B', subject: 'Robotic AutoFetch' }
    ]
  };

  constructor(private http: HttpClient) {}

  getSummary(): Observable<any> {
    return this.http.get<any>(API_ROUTES.DASHBOARD_SUMMARY).pipe(
      catchError(() => {
        console.warn('⚠️ Dashboard API down. Loading Mock Summary.');
        return of(this.mockSummary);
      })
    );
  }
}