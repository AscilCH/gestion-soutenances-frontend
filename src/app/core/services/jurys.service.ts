import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { API_ROUTES } from '../config/api-routes.config';

// On définit l'interface qui matche exactement avec ton nouveau HTML
export interface StaffMember {
  id: string; 
  name: string;
  department: string;
  role: string;
  status: 'Available' | 'In Defense' | 'Unavailable';
  avatarColor: string; // Les classes Tailwind pour le dégradé
}

@Injectable({
  providedIn: 'root'
})
export class JuryService {
  
  // Injection du client HTTP
  private http = inject(HttpClient);

  // Nos données mockées (Fallback)
  private mockStaff: StaffMember[] = [
    { 
      id: 'PRF-001', 
      name: 'Ahmed Kharrat', 
      department: 'Computer Science', 
      role: 'Jury President', 
      status: 'Available', 
      avatarColor: 'from-blue-500 to-indigo-500' 
    },
    { 
      id: 'PRF-002', 
      name: 'Rim Jallouli', 
      department: 'Software Engineering', 
      role: 'Supervisor', 
      status: 'In Defense', 
      avatarColor: 'from-emerald-400 to-teal-500' 
    },
    { 
      id: 'PRF-003', 
      name: 'Ali Wali', 
      department: 'Computer Science', 
      role: 'Examiner', 
      status: 'Available', 
      avatarColor: 'from-amber-400 to-orange-500' 
    },
    { 
      id: 'PRF-004', 
      name: 'Raouia Taktak', 
      department: 'Computer Science', 
      role: 'Coach', 
      status: 'Unavailable', 
      avatarColor: 'from-rose-400 to-red-500' 
    },
    { 
      id: 'PRF-005', 
      name: 'Faiez Gargouri', 
      department: 'Data Science', 
      role: 'Jury President', 
      status: 'Available', 
      avatarColor: 'from-purple-500 to-fuchsia-500' 
    }
  ];

  getAll(): Observable<StaffMember[]> {
    // 1. On essaie d'appeler l'API en utilisant ton fichier de constantes
    return this.http.get<any[]>(API_ROUTES.JURYS).pipe(
      
      // On transforme les données du backend pour qu'elles matchent le design des cartes
      map(apiData => {
        return apiData.map((prof, index) => ({
          // On s'adapte au format de l'API (prenom + nom ou name direct)
          id: `PRF-00${prof.idEnseignant || prof.id || index + 1}`,
          name: prof.name || `${prof.prenom} ${prof.nom}`.trim(),
          department: prof.department || 'Informatique',
          role: prof.role || 'Enseignant',
          status: prof.status || 'Available',
          // On recycle les belles couleurs du mock pour les profs de l'API
          avatarColor: this.mockStaff[index % this.mockStaff.length].avatarColor 
        } as StaffMember));
      }),

      // 2. Si l'API est down, on intercepte l'erreur et on bascule sur les mocks
      catchError((error) => {
        console.warn('⚠️ API down ou inaccessible. Chargement des données Mock (Jury).', error.message);
        return of([...this.mockStaff]);
      })
    );
  }
// À ajouter dans JuryService
  create(staff: Partial<StaffMember>): Observable<StaffMember> {
    // 1. Tentative d'appel API (décommente quand le backend est prêt)
    // return this.http.post<StaffMember>(API_ROUTES.JURYS, staff);

    // 2. Fallback local avec génération de couleur et d'ID aléatoire
    const gradients = [
      'from-blue-500 to-indigo-500', 'from-emerald-400 to-teal-500', 
      'from-amber-400 to-orange-500', 'from-purple-500 to-fuchsia-500',
      'from-rose-400 to-red-500', 'from-cyan-400 to-blue-500'
    ];
    
    const newStaff: StaffMember = {
      id: `PRF-00${Math.floor(Math.random() * 100) + 10}`,
      name: staff.name!,
      department: staff.department!,
      role: staff.role!,
      status: 'Available', // Dispo par défaut
      avatarColor: gradients[Math.floor(Math.random() * gradients.length)] // Dégradé aléatoire
    };

    this.mockStaff.unshift(newStaff); // Ajoute au début de la liste
    return of(newStaff);
  }
}