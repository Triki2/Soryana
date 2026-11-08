import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE } from '../../config/site.config';
import { IconComponent } from '../icon/icon.component';

/**
 * Pastille « contenu de démonstration ».
 * Disparaît automatiquement quand `SITE.demoMode` passe à `false`.
 */
@Component({
  selector: 'app-demo-note',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    @if (demo) {
      <span class="demo-note"><app-icon name="info" [size]="14" /><ng-content /></span>
    }
  `,
  styles: `
    :host {
      display: contents;
    }
  `,
})
export class DemoNoteComponent {
  protected readonly demo = SITE.demoMode;
}
