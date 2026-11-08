import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from './i18n/i18n.service';
import { HeaderComponent } from './sections/header/header.component';
import { HeroComponent } from './sections/hero/hero.component';
import { SelectionComponent } from './sections/selection/selection.component';
import { MenuComponent } from './sections/menu/menu.component';
import { GalleryComponent } from './sections/gallery/gallery.component';
import { ReviewsComponent } from './sections/reviews/reviews.component';
import { ContactComponent } from './sections/contact/contact.component';
import { FooterComponent } from './sections/footer/footer.component';
import { MobileCtaComponent } from './sections/mobile-cta/mobile-cta.component';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeaderComponent,
    HeroComponent,
    SelectionComponent,
    MenuComponent,
    GalleryComponent,
    ReviewsComponent,
    ContactComponent,
    FooterComponent,
    MobileCtaComponent,
  ],
  template: `
    <a class="skip-link" href="#contenu">{{ i18n.t().skip }}</a>
    <app-header />
    <main id="contenu" tabindex="-1">
      <app-hero />
      <app-selection />
      <app-menu />
      <app-gallery />
      <app-reviews />
      <app-contact />
    </main>
    <app-footer />
    <app-mobile-cta />
  `,
  styles: `
    main:focus {
      outline: none;
    }
  `,
})
export class App {
  protected readonly i18n = inject(I18n);
}
