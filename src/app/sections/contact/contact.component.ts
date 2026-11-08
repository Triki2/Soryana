import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import {
  EMAIL_URL,
  LOCATIONS,
  SITE,
  TEL_URL,
  VISIBLE_SOCIALS,
  whatsappUrl,
} from '../../config/site.config';
import { I18n } from '../../i18n/i18n.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  protected readonly i18n = inject(I18n);
  protected readonly site = SITE;
  protected readonly telUrl = TEL_URL;
  protected readonly whatsappUrl = computed(() => whatsappUrl(this.i18n.lang()));
  protected readonly emailUrl = EMAIL_URL;
  protected readonly locations = LOCATIONS;
  protected readonly socials = VISIBLE_SOCIALS;
}
