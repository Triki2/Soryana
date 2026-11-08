import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { SITE, TEL_URL } from '../../config/site.config';
import { HERO_SLIDES, IMAGES } from '../../data/images';
import { DISH_RIBBON } from '../../data/site-content';
import { I18n } from '../../i18n/i18n.service';
import { IconComponent } from '../../shared/icon/icon.component';

/** Durée d'affichage de chaque photo du diaporama (ms). */
const SLIDE_MS = 5500;

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  protected readonly i18n = inject(I18n);
  protected readonly slides = HERO_SLIDES;
  protected readonly logo = IMAGES.logo;
  protected readonly tagline = SITE.tagline;
  protected readonly telUrl = TEL_URL;
  /** Liste doublée pour un défilement continu sans couture. */
  protected readonly ribbon = [...DISH_RIBBON, ...DISH_RIBBON];

  /** Photo affichée. */
  protected readonly current = signal(0);
  /** Photos déjà demandées : les suivantes ne se chargent qu'au moment voulu (économie de bande passante). */
  protected readonly loadedUpTo = signal(1);

  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    afterNextRender(() => this.start());
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  protected go(index: number): void {
    const n = this.slides.length;
    const next = (index + n) % n;
    this.current.set(next);
    // précharge la photo suivante pendant que celle-ci s'affiche
    this.loadedUpTo.update((v) => Math.max(v, Math.min(next + 1, n - 1)));
    this.start();
  }

  private start(): void {
    this.stop();
    this.timer = setInterval(() => {
      if (!document.hidden) this.go(this.current() + 1);
    }, SLIDE_MS);
  }

  private stop(): void {
    clearInterval(this.timer);
  }
}
