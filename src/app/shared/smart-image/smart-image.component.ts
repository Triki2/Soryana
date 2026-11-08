import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { I18n } from '../../i18n/i18n.service';
import { SiteImage } from '../../models/content.models';
import { IconComponent } from '../icon/icon.component';

/**
 * Image résiliente : fond « squelette » pendant le chargement,
 * fondu à l'apparition, et repli élégant en cas d'erreur.
 * Remplit son conteneur (object-fit: cover) — le parent fixe le ratio.
 */
@Component({
  selector: 'app-smart-image',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  host: {
    '[class.is-loaded]': 'loaded()',
    '[class.has-error]': 'failed()',
  },
  template: `
    @if (!failed()) {
      <img
        [src]="image().src"
        [alt]="decorative() ? '' : i18n.tr(image().alt)"
        [attr.loading]="priority() ? 'eager' : 'lazy'"
        [attr.fetchpriority]="priority() ? 'high' : null"
        [attr.sizes]="sizes()"
        decoding="async"
        [style.--focus]="image().focus ?? null"
        (load)="loaded.set(true)"
        (error)="failed.set(true)"
      />
    } @else {
      <div class="fallback" role="img" [attr.aria-label]="decorative() ? null : i18n.tr(image().alt)">
        <app-icon name="star" [size]="26" [stroke]="1.2" />
        <span>{{ i18n.t().imageSoon }}</span>
      </div>
    }
  `,
  styles: `
    :host {
      position: relative;
      display: block;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background:
        linear-gradient(110deg, transparent 30%, rgba(250, 245, 236, 0.1) 50%, transparent 70%) 0 0 / 250% 100%,
        var(--brown-800);
      animation: shimmer 1.6s linear infinite;
    }
    :host(.is-loaded),
    :host(.has-error) {
      animation: none;
      background: var(--brown-800);
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      /* Un parent peut forcer le recadrage via --focus-override (ex. en mobile). */
      object-position: var(--focus-override, var(--focus, 50% 50%));
      opacity: 0;
      transition:
        opacity 0.8s var(--ease),
        transform 1.2s var(--ease);
    }
    :host(.is-loaded) img {
      opacity: 1;
    }
    .fallback {
      display: grid;
      place-content: center;
      justify-items: center;
      gap: 0.5rem;
      width: 100%;
      height: 100%;
      color: var(--saffron-400);
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      background:
        radial-gradient(circle at 30% 20%, rgba(192, 96, 58, 0.25), transparent 60%),
        var(--brown-800);
    }
    @keyframes shimmer {
      to {
        background-position: -150% 0, 0 0;
      }
    }
  `,
})
export class SmartImageComponent {
  protected readonly i18n = inject(I18n);
  readonly image = input.required<SiteImage>();
  readonly priority = input(false);
  readonly decorative = input(false);
  readonly sizes = input<string | null>(null);

  protected readonly loaded = signal(false);
  protected readonly failed = signal(false);
}
