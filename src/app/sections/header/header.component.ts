import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { NAV_LINKS } from '../../data/site-content';
import { I18n } from '../../i18n/i18n.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { LangSwitchComponent } from '../../shared/lang-switch/lang-switch.component';
import { LogoComponent } from '../../shared/logo/logo.component';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, LangSwitchComponent, LogoComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  host: {
    '[class.is-scrolled]': 'scrolled()',
    '[class.is-open]': 'open()',
    '(window:scroll)': 'onScroll()',
    '(window:resize)': 'onResize()',
    '(document:keydown.escape)': 'close(true)',
  },
})
export class HeaderComponent {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly i18n = inject(I18n);

  protected readonly links = NAV_LINKS;
  protected readonly scrolled = signal(false);
  protected readonly open = signal(false);
  protected readonly active = signal(NAV_LINKS[0].target);

  private readonly toggleBtn = viewChild<ElementRef<HTMLButtonElement>>('toggleBtn');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  constructor() {
    effect(() => {
      this.document.body.classList.toggle('no-scroll', this.open());
      if (this.open()) {
        queueMicrotask(() => this.panel()?.nativeElement.querySelector<HTMLElement>('a')?.focus());
      }
    });

    afterNextRender(() => {
      this.onScroll();
      this.observeSections();
    });
  }

  protected onScroll(): void {
    this.scrolled.set((this.document.defaultView?.scrollY ?? 0) > 24);
  }

  protected onResize(): void {
    if (this.open() && (this.document.defaultView?.innerWidth ?? 0) >= 960) {
      this.close();
    }
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  protected close(restoreFocus = false): void {
    if (!this.open()) return;
    this.open.set(false);
    if (restoreFocus) this.toggleBtn()?.nativeElement.focus();
  }

  /** Garde le focus dans le menu mobile (Tab / Maj+Tab). */
  protected trapFocus(event: KeyboardEvent): void {
    if (event.key !== 'Tab') return;
    const root = this.panel()?.nativeElement;
    const toggle = this.toggleBtn()?.nativeElement;
    if (!root || !toggle) return;
    const items = [toggle, ...Array.from(root.querySelectorAll<HTMLElement>('a, button'))];
    const first = items[0];
    const last = items[items.length - 1];
    const current = this.document.activeElement;
    if (event.shiftKey && current === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /** Met en évidence le lien de la section visible. */
  private observeSections(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.active.set(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const link of this.links) {
      const section = this.document.getElementById(link.target);
      if (section) observer.observe(section);
    }
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
