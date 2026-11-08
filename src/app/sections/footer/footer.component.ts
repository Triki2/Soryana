import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LOCATIONS, SITE, VISIBLE_SOCIALS, whatsappUrl } from '../../config/site.config';
import { NAV_LINKS } from '../../data/site-content';
import { I18n } from '../../i18n/i18n.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { LogoComponent } from '../../shared/logo/logo.component';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, LogoComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly i18n = inject(I18n);
  protected readonly site = SITE;
  protected readonly links = NAV_LINKS;
  protected readonly locations = LOCATIONS;
  protected readonly whatsappUrl = computed(() => whatsappUrl(this.i18n.lang()));
  protected readonly socials = VISIBLE_SOCIALS;
  protected readonly year = new Date().getFullYear();
}
