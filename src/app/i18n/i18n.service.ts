import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { L, LANG_STORAGE_KEY, Lang, isLang } from './lang';
import { UI } from './ui';

/**
 * Langue courante du site (français, arabe, anglais).
 * Ordre de choix au premier chargement : paramètre `?lang=` → choix mémorisé →
 * langue du navigateur → français. Le changement est instantané (pas de rechargement).
 */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly document = inject(DOCUMENT);

  readonly lang = signal<Lang>(this.initialLang());
  readonly t = computed(() => UI[this.lang()]);
  readonly isRtl = computed(() => this.lang() === 'ar');

  constructor() {
    effect(() => {
      const lang = this.lang();
      const html = this.document.documentElement;
      html.lang = lang;
      html.dir = lang === 'ar' ? 'rtl' : 'ltr';
      this.document.title = this.t().metaTitle;
      this.document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', this.t().metaDescription);
    });
  }

  /** Texte dans la langue courante. */
  tr(text: L): string {
    return text[this.lang()];
  }

  /** Prix lisible : virgule décimale en français (8,5), point sinon (8.5). */
  price(value: number): string {
    const s = value.toFixed(value % 1 ? 1 : 0);
    return this.lang() === 'fr' ? s.replace('.', ',') : s;
  }

  set(lang: Lang): void {
    this.lang.set(lang);
    // Choix explicite du visiteur : on retire `?lang=` de l'adresse (ex. QR code en arabe)
    // pour que le rechargement de la page respecte ce nouveau choix.
    try {
      const url = new URL(this.document.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        this.document.defaultView?.history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    } catch {
      // Ignoré : l'adresse reste inchangée.
    }
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Stockage indisponible (navigation privée…) : le choix vaut pour la visite.
    }
  }

  private initialLang(): Lang {
    try {
      const param = new URLSearchParams(this.document.location.search).get('lang');
      if (isLang(param)) return param;
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (isLang(saved)) return saved;
    } catch {
      // Ignoré : on retombe sur la langue du navigateur.
    }
    const nav = (this.document.defaultView?.navigator.language ?? 'fr').slice(0, 2);
    return isLang(nav) ? nav : 'fr';
  }
}
