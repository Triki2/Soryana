import { Injectable, signal } from '@angular/core';
import { MENU_CATEGORIES } from '../data/menu.data';
import { MenuCategoryId } from '../models/content.models';

/** Catégorie du menu affichée : partagée entre « Nos spécialités » et la carte. */
@Injectable({ providedIn: 'root' })
export class MenuState {
  readonly activeId = signal<MenuCategoryId>(MENU_CATEGORIES[0].id);
}
