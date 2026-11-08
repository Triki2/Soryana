import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  viewChildren,
} from '@angular/core';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/menu.data';
import { I18n } from '../../i18n/i18n.service';
import { MenuCategoryId } from '../../models/content.models';
import { MenuState } from '../../shared/menu-state';
import { RevealDirective } from '../../shared/reveal.directive';
import { SmartImageComponent } from '../../shared/smart-image/smart-image.component';

@Component({
  selector: 'app-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective, SmartImageComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent {
  protected readonly categories = MENU_CATEGORIES;
  protected readonly activeId = inject(MenuState).activeId;
  protected readonly i18n = inject(I18n);

  protected readonly active = computed(
    () => this.categories.find((c) => c.id === this.activeId()) ?? this.categories[0],
  );
  protected readonly items = computed(() =>
    MENU_ITEMS.filter((item) => item.category === this.activeId()),
  );

  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  constructor() {
    // Garde l'onglet actif visible dans la barre défilante (mobile), y compris
    // quand il est choisi depuis « Nos spécialités ». Défilement horizontal seulement.
    effect(() => {
      const index = this.categories.findIndex((c) => c.id === this.activeId());
      const tab = this.tabs()[index]?.nativeElement;
      const list = tab?.parentElement;
      if (!tab || !list) return;
      // Centre l'onglet par mesure à l'écran : fonctionne aussi en arabe (RTL).
      const t = tab.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      list.scrollBy({ left: t.left + t.width / 2 - (l.left + l.width / 2), behavior: 'smooth' });
    });
  }

  protected select(id: MenuCategoryId): void {
    this.activeId.set(id);
  }

  /** Navigation clavier des onglets (motif WAI-ARIA « Tabs »). */
  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    const last = this.categories.length - 1;
    const next =
      event.key === 'ArrowRight' ? (index === last ? 0 : index + 1)
      : event.key === 'ArrowLeft' ? (index === 0 ? last : index - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    this.select(this.categories[next].id);
    const tab = this.tabs()[next]?.nativeElement;
    tab?.focus();
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  protected isSized(price: number | number[]): price is number[] {
    return Array.isArray(price);
  }

}
