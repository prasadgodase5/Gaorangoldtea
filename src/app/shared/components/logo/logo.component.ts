import { Component, Input } from '@angular/core';

/**
 * Circular farm / tea-garden emblem, recreated from the Gaoran Gold pack:
 * a sunrise over green tea hills with a small farmhouse.
 * Scales to the `size` input (px).
 */
@Component({
  selector: 'app-logo',
  standalone: true,
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
})
export class LogoComponent {
  @Input() size = 48;
}
