import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { SITE } from '../../config/site.config';
import { IMAGES } from '../../data/images';
import { I18n } from '../../i18n/i18n.service';

/**
 * Logo Soryana : pastille ronde (logo officiel, public/images/logo-soryana.webp)
 * suivie du mot-symbole « SORYANA », « NA » en rouge comme sur le logo.
 */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.logo--light]': 'tone() === "light"',
    '[class.logo--compact]': 'compact()',
  },
  template: `
    <img class="mark" [src]="logo.src" alt="" width="192" height="192" />
    <span class="word">
      <span class="name latin" lang="en">Sorya<span class="accent">na</span></span>
      @if (!compact()) {
        <span class="tag">{{ i18n.tr(descriptor) }}</span>
      }
    </span>
  `,
  styles: `
    :host {
      --logo-ink: var(--brown-900);
      display: inline-flex;
      align-items: center;
      gap: 0.7rem;
      color: var(--logo-ink);
    }
    :host(.logo--light) {
      --logo-ink: var(--cream-50);
    }
    .mark {
      width: 3rem;
      height: 3rem;
      flex-shrink: 0;
      border-radius: 50%;
      object-fit: cover;
      box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--logo-ink) 30%, transparent);
    }
    .word {
      display: grid;
      line-height: 1;
    }
    .name {
      font-family: var(--font-brand);
      font-size: 1.45rem;
      font-weight: 500;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      white-space: nowrap;
    }
    .accent {
      color: var(--red-500);
    }
    .tag {
      margin-top: 0.35rem;
      font-size: 0.6rem;
      font-weight: 600;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      opacity: 0.72;
      white-space: nowrap;
    }
  `,
})
export class LogoComponent {
  readonly tone = input<'dark' | 'light'>('dark');
  readonly compact = input(false);
  protected readonly i18n = inject(I18n);
  protected readonly descriptor = SITE.descriptor;
  protected readonly logo = IMAGES.logo;
}
