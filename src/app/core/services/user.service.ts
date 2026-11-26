import { inject, Injectable, signal } from '@angular/core';
import { User } from '../../features/users/models/user.model';
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UserService {
  readonly id =Math.random().toString(36).slice(2,8);
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/projects';

  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  constructor() {
    console.log(`[UserService] instance créée — id = ${this.id}`);

  }
  getUsers(): Observable<User[]> {
    this._loading.set(true);
    this._error.set(null);

    return this.http.get<User[]>(this.apiUrl).pipe(
      // json-server 1.x : "1" → 1, sinon task.assigneeId (number) ne correspondrait plus à user.id
      map(users => users.map(user => ({ ...user, id: Number(user.id) }))),
      catchError(() => {
        this._error.set('Impossible de charger les utilisateurs. Le serveur (npm run api) est-il lancé ?');
        return of([]);
      }),
      finalize(() => this._loading.set(false)),
    );
  }


  getUserById(id: number): Observable<User | undefined> {
    this._loading.set(true);
    this._error.set(null);

    return this.http.get<User>(`${this.apiUrl}/${id}`).pipe(
      map(user => ({ ...user, id: Number(user.id) })),
      catchError(() => {
        this._error.set(`Utilisateur ${id} introuvable.`);   // ex. 404 sur /users/99
        return of(undefined);
      }),
      finalize(() => this._loading.set(false)),
    );
  }
}
