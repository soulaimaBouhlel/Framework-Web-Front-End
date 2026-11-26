import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  // L'état : les identifiants des projets favoris.
  // private → seul le service peut le modifier (via toggle)
  private readonly favoriteIds = signal<Set<number>>(new Set());

  // Nombre de favoris, recalculé automatiquement quand favoriteIds change
  readonly count = computed(() => this.favoriteIds().size);

  // Lit le Signal → appelé dans un template, l'affichage se met à jour tout seul
  isFavorite(projectId: number): boolean {
    return this.favoriteIds().has(projectId);
  }

  // Ajoute le projet s'il n'est pas favori, le retire sinon
  toggle(projectId: number): void {
    this.favoriteIds.update(ids => {
      const next = new Set(ids);           // nouveau Set : un Signal ne détecte qu'un changement de référence
      if (next.has(projectId)) {
        next.delete(projectId);
      } else {
        next.add(projectId);
      }
      return next;
    });
  }
}
