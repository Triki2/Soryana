import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18n } from '../../i18n/i18n.service';
import { LANGS, isLang } from '../../i18n/lang';
import { IconComponent } from '../icon/icon.component';

/**
 * Sélecteur de langue (Français / العربية / English).
 * Un <select> natif, transparent, recouvre l'étiquette visible :
 * il reste accessible au clavier et ouvre le sélecteur natif sur mobile.
 */
@Component({
  selector: 'app-lang-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <span class="face" aria-hidden="true">
      <app-icon name="globe" [size]="17" />
      <span class="code">{{ current().short }}</span>
      <app-icon name="chevron-down" [size]="14" />
    </span>
    <select [attr.aria-label]="i18n.t().language" (change)="onChange($event)">
      @for (lang of langs; track lang.code) {
        <option [value]="lang.code" [selected]="lang.code === i18n.lang()" [attr.lang]="lang.code">
          {{ lang.label }}
        </option>
      }
    </select>
  `,
  styles: `
    :host {
      position: relative;
      display: inline-flex;
      flex-shrink: 0;
    }
    .face {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      height: 2.75rem;
      padding: 0 0.8rem;
      border: 1px solid rgba(250, 245, 236, 0.3);
      border-radius: var(--radius-sm);
      color: var(--cream-50);
      font-family: var(--font-brand);
      font-size: 0.85rem;
      font-weight: 600;
      transition:
        background-color 0.3s var(--ease),
        border-color 0.3s var(--ease);
    }
    .code {
      min-width: 1.3em;
      text-align: center;
    }
    select {
      position: absolute;
      inset: 0;
      width: 100%;
      opacity: 0;
      cursor: pointer;
      font-size: 1rem;
      color: #000;
    }
    :host(:hover) .face {
      background: rgba(250, 245, 236, 0.08);
      border-color: rgba(250, 245, 236, 0.55);
    }
    :host(:focus-within) .face {
      outline: 2px solid var(--saffron-500);
      outline-offset: 2px;
    }
  `,
})
export class LangSwitchComponent {
  protected readonly i18n = inject(I18n);
  protected readonly langs = LANGS;
  protected readonly current = computed(() => LANGS.find((l) => l.code === this.i18n.lang()) ?? LANGS[0]);

  protected onChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (isLang(value)) this.i18n.set(value);
  }
}
