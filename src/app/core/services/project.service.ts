import { inject, Injectable, signal } from '@angular/core';
import { Project } from '../../features/projects/models/project.model';
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  readonly id =Math.random().toString(36).slice(2,8);
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/projects';
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  constructor() {
    console.log(`[ProjectService] instance créée — id = ${this.id}`);

  }
    getProjects(): Observable<Project[]> {
      this._loading.set(true);
      this._error.set(null);

      return this.http.get<Project[]>(this.apiUrl).pipe(
        // json-server 1.x transforme les id numériques en texte ("1") : on revient au modèle (number)
        map(projects => projects.map(project => ({ ...project, id: Number(project.id) }))),
        catchError(() => {
          this._error.set('Impossible de charger les projets. Le serveur (npm run api) est-il lancé ?');
          return of([]);                     // liste vide : l'application continue de fonctionner
        }),
        finalize(() => this._loading.set(false)),  // succès OU erreur : le chargement est fini
      );
    }
}
