import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { GALLERY } from '../../data/site-content';
import { I18n } from '../../i18n/i18n.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { SmartImageComponent } from '../../shared/smart-image/smart-image.component';

@Component({
  selector: 'app-gallery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, RevealDirective, SmartImageComponent],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  protected readonly i18n = inject(I18n);
  protected readonly images = GALLERY;
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.images[this.index()]);
  protected readonly failed = signal(false);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected open(i: number): void {
    this.show(i);
    const el = this.dialog().nativeElement;
    if (!el.open) el.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected step(delta: number): void {
    const n = this.images.length;
    this.show((this.index() + delta + n) % n);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.step(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.step(-1);
    }
  }

  /** Ferme si l'on clique sur le fond (hors du contenu). */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  private show(i: number): void {
    this.failed.set(false);
    this.index.set(i);
  }
}
