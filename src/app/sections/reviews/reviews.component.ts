import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FEEDBACK_DISPLAY, SITE, feedbackUrl } from '../../config/site.config';
import { I18n } from '../../i18n/i18n.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

/**
 * Section « Avis » : lien vers les avis Google, et carte de la direction
 * pour les remarques et réclamations (WhatsApp de la direction).
 */
@Component({
  selector: 'app-reviews',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, RevealDirective],
  template: `
    <section id="avis" class="section reviews" aria-labelledby="reviews-title">
      <div class="container">
        <header class="head">
          <p class="eyebrow" appReveal>{{ i18n.t().revEyebrow }}</p>
          <h2 id="reviews-title" class="title" appReveal [revealDelay]="80">
            {{ i18n.t().revTitle }} <em>{{ i18n.t().revTitleEm }}</em>
          </h2>
        </header>

        <div class="cards">
          <article class="card card--google" appReveal [revealDelay]="120">
            <div class="stars" aria-hidden="true">
              @for (s of stars; track $index) {
                <svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" /></svg>
              }
            </div>
            <h3 class="card__title">{{ i18n.t().revGoogleTitle }}</h3>
            <p class="card__text">{{ i18n.t().revGoogleText }}</p>
            <a class="btn btn--review" [href]="googleUrl" target="_blank" rel="noopener">
              <svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" /></svg>
              {{ i18n.t().revGoogleBtn }}
              <app-icon name="arrow" [size]="16" class="move" />
            </a>
          </article>

          <article class="card card--direction" appReveal [revealDelay]="200">
            <span class="card__badge" aria-hidden="true"><app-icon name="whatsapp" [size]="26" /></span>
            <h3 class="card__title">{{ i18n.t().revDirTitle }}</h3>
            <p class="card__text">{{ i18n.t().revDirText }}</p>
            <a class="card__number" dir="ltr" [href]="feedbackUrl()" target="_blank" rel="noopener">{{ number }}</a>
            <a class="btn btn--whatsapp" [href]="feedbackUrl()" target="_blank" rel="noopener">
              <app-icon name="whatsapp" [size]="20" />
              {{ i18n.t().revDirBtn }}
            </a>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .reviews {
      background: var(--cream-50);
    }
    .head {
      display: grid;
      justify-items: center;
      gap: 0.9rem;
      margin-bottom: clamp(2rem, 5vw, 3.2rem);
      text-align: center;
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: clamp(1rem, 2.5vw, 1.75rem);
      max-width: 62rem;
      margin-inline: auto;
    }
    .card {
      display: grid;
      align-content: start;
      justify-items: start;
      gap: 0.9rem;
      padding: clamp(1.6rem, 3.5vw, 2.4rem);
      border-radius: 22px;
    }
    .card--google {
      align-content: center;
      border: 1px solid var(--line);
      background: #fff;
      box-shadow: var(--shadow-card);
    }
    .card--direction {
      background:
        radial-gradient(circle at 90% 0%, rgba(200, 22, 30, 0.32), transparent 55%),
        var(--brown-900);
      color: var(--cream-50);
      box-shadow: var(--shadow-soft);
    }
    .stars {
      display: flex;
      gap: 0.2rem;

      svg {
        width: 1.5rem;
        height: 1.5rem;
        fill: #f4b400;
      }
    }
    .card__badge {
      display: grid;
      place-items: center;
      width: 3.2rem;
      height: 3.2rem;
      border-radius: 50%;
      background: #1f7a4d;
      color: #fff;
    }
    .card__title {
      font-size: clamp(1.5rem, 2.6vw, 1.9rem);
    }
    .card__text {
      color: var(--ink-soft);
      max-width: 26rem;
    }
    .card--direction .card__text {
      color: var(--on-dark-soft);
    }
    .card__number {
      font-family: var(--font-brand);
      font-size: clamp(1.5rem, 3vw, 1.9rem);
      font-weight: 600;
      letter-spacing: 0.03em;
      color: var(--cream-50);
      white-space: nowrap;

      &:hover {
        color: var(--red-400);
      }
    }
    .btn {
      margin-top: 0.4rem;
    }
    .btn--review {
      min-height: 3.5rem;
      padding-inline: 1.8rem;
      font-size: 0.85rem;

      .star {
        width: 1.15rem;
        height: 1.15rem;
        fill: #f4b400;
      }
    }
    @media (max-width: 719.98px) {
      .cards {
        grid-template-columns: 1fr;
      }
      .card .btn {
        width: 100%;
      }
    }
  `,
})
export class ReviewsComponent {
  protected readonly i18n = inject(I18n);
  protected readonly stars = [1, 2, 3, 4, 5];
  protected readonly googleUrl = SITE.reviews.googleUrl;
  protected readonly number = FEEDBACK_DISPLAY;
  protected readonly feedbackUrl = computed(() => feedbackUrl(this.i18n.lang()));
}
