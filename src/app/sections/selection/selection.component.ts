import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { MENU_CATEGORIES } from '../../data/menu.data';
import { I18n } from '../../i18n/i18n.service';
import { MenuCategoryId } from '../../models/content.models';
import { MenuState } from '../../shared/menu-state';
import { RevealDirective } from '../../shared/reveal.directive';
import { SmartImageComponent } from '../../shared/smart-image/smart-image.component';

@Component({
  selector: 'app-selection',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective, SmartImageComponent],
  template: `
    <section id="selection" class="section selection" aria-labelledby="selection-title">
      <div class="container">
        <header class="head">
          <p class="eyebrow" appReveal>{{ i18n.t().selEyebrow }}</p>
          <h2 id="selection-title" class="title" appReveal [revealDelay]="80">{{ i18n.t().selTitle }}</h2>
        </header>

        <ul class="cards" role="list">
          @for (cat of categories; track cat.id; let i = $index) {
            <li appReveal [revealDelay]="(i % 3) * 80">
              <a class="card" href="#menu" (click)="open($event, cat.id)">
                <app-smart-image [image]="cat.cover" [decorative]="true" sizes="(min-width: 960px) 30vw, 50vw" />
                <span class="card__label">{{ i18n.tr(cat.label) }}</span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .selection {
      background: var(--cream-100);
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
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: clamp(0.7rem, 1.6vw, 1.25rem);
    }
    @media (max-width: 1099.98px) {
      .cards {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    .card {
      position: relative;
      display: block;
      aspect-ratio: 4 / 4.4;
      border-radius: 18px;
      overflow: hidden;
      box-shadow: var(--shadow-card);

      app-smart-image ::ng-deep img {
        transition:
          opacity 0.8s var(--ease),
          transform 1s var(--ease);
      }
      &::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(0deg, rgba(17, 13, 12, 0.85) 0%, rgba(17, 13, 12, 0.1) 60%);
      }
      &:hover app-smart-image ::ng-deep img {
        transform: scale(1.07);
      }
    }
    .card__label {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1;
      padding: 1.1rem 1.2rem;
      color: #fff;
      font-family: var(--font-brand);
      font-size: clamp(0.85rem, 1.6vw, 1.15rem);
      font-weight: 500;
      letter-spacing: 0.16em;
      text-transform: uppercase;

      &::before {
        content: '';
        display: block;
        width: 1.6rem;
        height: 2px;
        margin-bottom: 0.6rem;
        background: var(--red-500);
        transition: width 0.4s var(--ease);
      }
    }
    .card:hover .card__label::before {
      width: 3rem;
    }
    @media (max-width: 719.98px) {
      .cards {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      /* 9 catégories : la dernière occupe toute la largeur */
      li:last-child:nth-child(odd) {
        grid-column: 1 / -1;

        .card {
          aspect-ratio: 16 / 7;
        }
      }
      .card {
        aspect-ratio: 1 / 1;
        border-radius: 14px;
      }
      .card__label {
        padding: 0.8rem 0.85rem;
        letter-spacing: 0.1em;
      }
    }
  `,
})
export class SelectionComponent {
  private readonly state = inject(MenuState);
  protected readonly i18n = inject(I18n);
  private readonly document = inject(DOCUMENT);
  protected readonly categories = MENU_CATEGORIES;

  protected open(event: Event, id: MenuCategoryId): void {
    event.preventDefault();
    this.state.activeId.set(id);
    this.document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  }
}
