import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { whatsappUrl } from '../../config/site.config';
import { I18n } from '../../i18n/i18n.service';
import { IconComponent } from '../../shared/icon/icon.component';

/**
 * Barre d'action fixe en bas d'écran, uniquement sur mobile,
 * affichée une fois le hero dépassé : le menu et le contact restent à portée de pouce.
 */
@Component({
  selector: 'app-mobile-cta',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  host: {
    '[class.is-visible]': 'visible()',
    '(window:scroll)': 'onScroll()',
  },
  template: `
    <nav class="bar" [attr.aria-label]="i18n.t().quickActions" [attr.inert]="visible() ? null : ''">
      <a class="bar__btn bar__btn--menu" href="#menu">
        <app-icon name="utensils" [size]="18" /> {{ i18n.t().ctaMenu }}
      </a>
      <a class="bar__btn" href="#contact">
        <app-icon name="pin" [size]="18" /> {{ i18n.t().ctaContact }}
      </a>
      <a
        class="bar__btn bar__btn--wa"
        [href]="whatsappUrl()"
        target="_blank"
        rel="noopener"
        [attr.aria-label]="i18n.t().ctaWhatsapp"
      >
        <app-icon name="whatsapp" [size]="20" />
      </a>
    </nav>
  `,
  styles: `
    :host {
      position: fixed;
      left: 0.75rem;
      right: 0.75rem;
      bottom: max(0.75rem, env(safe-area-inset-bottom));
      z-index: 90;
      display: none;
      transform: translateY(140%);
      transition: transform 0.45s var(--ease);
    }
    :host(.is-visible) {
      transform: none;
    }
    .bar {
      display: grid;
      grid-template-columns: 1fr 1fr auto;
      gap: 0.4rem;
      padding: 0.4rem;
      border-radius: 8px;
      background: rgba(29, 20, 16, 0.95);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.6);
    }
    .bar__btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      min-height: 3rem;
      padding: 0 1rem;
      border-radius: 5px;
      color: var(--cream-50);
      font-size: 0.74rem;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }
    .bar__btn--menu {
      background: var(--saffron-500);
      color: var(--brown-950);
    }
    .bar__btn--wa {
      width: 3rem;
      padding: 0;
      background: #1f7a4d;
    }
    @media (max-width: 720px) {
      :host {
        display: block;
      }
    }
  `,
})
export class MobileCtaComponent {
  private readonly document = inject(DOCUMENT);
  protected readonly i18n = inject(I18n);
  protected readonly whatsappUrl = computed(() => whatsappUrl(this.i18n.lang()));
  protected readonly visible = signal(false);

  protected onScroll(): void {
    const win = this.document.defaultView;
    if (!win) return;
    this.visible.set(win.scrollY > win.innerHeight * 0.7);
  }
}
