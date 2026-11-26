import { Component, inject } from '@angular/core';
import { FavoritesService } from '../../../core/services/favorites.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  // Partie 3 Q3 — même instance que celle injectée dans chaque ProjectCard
  protected readonly favorites = inject(FavoritesService);
}
